import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MetaGraphApiUtil } from './utils/meta-graph-api.util';
import { InstagramProfileDto } from './dto';
import {
  MetaGraphApiResponse,
  MetaBusinessDiscoveryResponse,
} from './interfaces/meta-api-response.interface';

@Injectable()
export class InstagramService {
  private readonly logger = new Logger(InstagramService.name);
  private readonly metaGraphApi: MetaGraphApiUtil;
  private readonly igBusinessAccountId: string;

  constructor(private configService: ConfigService) {
    this.logger.log('🚀 Inicializando Instagram Service...');

    const accessToken = this.configService.get<string>('META_ACCESS_TOKEN');
    const igBusinessAccountId = this.configService.get<string>(
      'IG_BUSINESS_ACCOUNT_ID',
    );
    const apiVersion = this.configService.get<string>(
      'META_API_VERSION',
      'v24.0',
    );

    if (!accessToken) {
      this.logger.error('❌ META_ACCESS_TOKEN não configurado');
      throw new Error(
        'META_ACCESS_TOKEN não configurado nas variáveis de ambiente',
      );
    }

    if (!igBusinessAccountId) {
      this.logger.error('❌ IG_BUSINESS_ACCOUNT_ID não configurado');
      throw new Error(
        'IG_BUSINESS_ACCOUNT_ID não configurado nas variáveis de ambiente',
      );
    }

    this.igBusinessAccountId = igBusinessAccountId;
    this.metaGraphApi = new MetaGraphApiUtil({
      accessToken,
      apiVersion,
    });

    this.logger.log(
      `✅ Instagram Service configurado - API Version: ${apiVersion}`,
    );
    this.logger.log(`📱 Instagram Business Account ID: ${igBusinessAccountId}`);
  }

  async getCreatorProfile(
    username: string,
    mediaLimit: number = 15,
  ): Promise<InstagramProfileDto> {
    this.logger.log(
      `🔍 Buscando perfil do Instagram: @${username} (${mediaLimit} posts)`,
    );

    try {
      const response: MetaGraphApiResponse =
        await this.metaGraphApi.getBusinessDiscovery(
          this.igBusinessAccountId,
          username,
          mediaLimit,
        );

      const businessDiscovery: MetaBusinessDiscoveryResponse | undefined =
        response.instagram_business_account?.business_discovery;

      if (!businessDiscovery) {
        this.logger.warn(
          `⚠️  Perfil @${username} não encontrado ou não é business`,
        );
        throw new Error('Perfil não encontrado ou não é uma conta business');
      }

      this.logger.log(
        `✅ Perfil @${username} encontrado - ${businessDiscovery.followers_count} seguidores`,
      );

      const media = (businessDiscovery.media?.data || []).map((item) => ({
        id: item.id,
        caption: item.caption,
        media_type: item.media_type,
        media_url: item.media_url,
        permalink: item.permalink,
        like_count: item.like_count,
        comments_count: item.comments_count,
        timestamp: item.timestamp,
        children: item.children?.data,
      }));

      return {
        username: businessDiscovery.username,
        name: businessDiscovery.name,
        biography: businessDiscovery.biography || '',
        followers_count: businessDiscovery.followers_count,
        follows_count: businessDiscovery.follows_count,
        media_count: businessDiscovery.media_count,
        profile_picture_url: businessDiscovery.profile_picture_url,
        media,
      };
    } catch (error) {
      if (error instanceof Error) {
        this.logger.error(
          `❌ Erro ao buscar perfil @${username}: ${error.message}`,
        );
        throw new InternalServerErrorException(
          `Erro ao buscar perfil do Instagram: ${error.message}`,
        );
      }
      this.logger.error(`❌ Erro desconhecido ao buscar perfil @${username}`);
      throw new InternalServerErrorException(
        'Erro ao buscar perfil do Instagram',
      );
    }
  }
}
