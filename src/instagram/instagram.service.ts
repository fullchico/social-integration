import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { MetaGraphApiUtil } from './utils/meta-graph-api.util';
import { InstagramProfileDto } from './dto';
import {
  MetaGraphApiResponse,
  MetaBusinessDiscoveryResponse,
} from './interfaces/meta-api-response.interface';

@Injectable()
export class InstagramService {
  private readonly metaGraphApi: MetaGraphApiUtil;
  private readonly igBusinessAccountId: string;

  constructor() {
    const accessToken = process.env.META_ACCESS_TOKEN;
    const igBusinessAccountId = process.env.IG_BUSINESS_ACCOUNT_ID;

    if (!accessToken) {
      throw new Error(
        'META_ACCESS_TOKEN não configurado nas variáveis de ambiente',
      );
    }

    if (!igBusinessAccountId) {
      throw new Error(
        'IG_BUSINESS_ACCOUNT_ID não configurado nas variáveis de ambiente',
      );
    }

    this.igBusinessAccountId = igBusinessAccountId;
    this.metaGraphApi = new MetaGraphApiUtil({
      accessToken,
      apiVersion: process.env.META_API_VERSION || 'v24.0',
    });
  }

  async getCreatorProfile(
    username: string,
    mediaLimit: number = 15,
  ): Promise<InstagramProfileDto> {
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
        throw new Error('Perfil não encontrado ou não é uma conta business');
      }

      return {
        username: businessDiscovery.username,
        name: businessDiscovery.name,
        biography: businessDiscovery.biography || '',
        followers_count: businessDiscovery.followers_count,
        follows_count: businessDiscovery.follows_count,
        media_count: businessDiscovery.media_count,
        profile_picture_url: businessDiscovery.profile_picture_url,
        media: businessDiscovery.media?.data || [],
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new InternalServerErrorException(
          `Erro ao buscar perfil do Instagram: ${error.message}`,
        );
      }
      throw new InternalServerErrorException(
        'Erro ao buscar perfil do Instagram',
      );
    }
  }
}
