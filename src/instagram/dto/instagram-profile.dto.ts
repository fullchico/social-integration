import { ApiProperty } from '@nestjs/swagger';
import { InstagramMediaDto } from './instagram-media.dto';

export class InstagramProfileDto {
  @ApiProperty({
    description: 'Nome de usuário do Instagram',
    example: 'cristiano',
  })
  username: string;

  @ApiProperty({
    description: 'Nome completo do perfil',
    example: 'Cristiano Ronaldo',
  })
  name: string;

  @ApiProperty({
    description: 'Biografia do perfil',
    example: 'Atleta profissional',
  })
  biography: string;

  @ApiProperty({
    description: 'Número de seguidores',
    example: 500000000,
  })
  followers_count: number;

  @ApiProperty({
    description: 'Número de perfis que o usuário segue',
    example: 500,
  })
  follows_count: number;

  @ApiProperty({
    description: 'Número total de posts no perfil',
    example: 3500,
  })
  media_count: number;

  @ApiProperty({
    description: 'URL da foto de perfil',
    example: 'https://scontent.cdninstagram.com/v/...',
  })
  profile_picture_url: string;

  @ApiProperty({
    description: 'Lista de posts recentes',
    type: [InstagramMediaDto],
  })
  media: InstagramMediaDto[];
}
