import { Controller, Get, Logger, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { InstagramService } from './instagram.service';
import { GetProfileDto, InstagramProfileDto } from './dto';

@ApiTags('instagram')
@Controller('instagram')
export class InstagramController {
  private readonly logger = new Logger(InstagramController.name);

  constructor(private readonly instagramService: InstagramService) {}

  @Get('profile')
  @ApiOperation({
    summary: 'Obter perfil de criador do Instagram',
    description:
      'Retorna informações detalhadas de um perfil business do Instagram, incluindo dados do perfil e posts recentes',
  })
  @ApiQuery({
    name: 'username',
    description: 'Nome de usuário do Instagram (sem @)',
    example: 'cristiano',
  })
  @ApiQuery({
    name: 'limit',
    description: 'Número de posts a retornar (1-100)',
    required: false,
    example: 15,
  })
  @ApiResponse({
    status: 200,
    description: 'Perfil obtido com sucesso',
    type: InstagramProfileDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Parâmetros inválidos',
  })
  @ApiResponse({
    status: 500,
    description: 'Erro ao buscar perfil do Instagram',
  })
  async getProfile(
    @Query() query: GetProfileDto,
  ): Promise<InstagramProfileDto> {
    this.logger.log(
      `📨 GET /instagram/profile - username: ${query.username}, limit: ${query.limit || 15}`,
    );

    const result = await this.instagramService.getCreatorProfile(
      query.username,
      query.limit || 15,
    );

    this.logger.log(
      `✅ Resposta enviada - @${result.username} (${result.media.length} posts)`,
    );

    return result;
  }
}
