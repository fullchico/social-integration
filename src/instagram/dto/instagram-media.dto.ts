import { ApiProperty } from '@nestjs/swagger';

export class InstagramMediaChildDto {
  @ApiProperty({
    description: 'ID único do item do carrossel',
    example: '18069176582385971',
  })
  id: string;

  @ApiProperty({
    description: 'Tipo de mídia do item',
    enum: ['IMAGE', 'VIDEO'],
    example: 'IMAGE',
  })
  media_type: 'IMAGE' | 'VIDEO';

  @ApiProperty({
    description: 'URL da mídia do item',
    example: 'https://scontent.cdninstagram.com/v/...',
  })
  media_url: string;
}

export class InstagramMediaDto {
  @ApiProperty({
    description: 'ID único do post no Instagram',
    example: '18027939642294123',
  })
  id: string;

  @ApiProperty({
    description: 'Legenda do post',
    example: 'Minha nova foto!',
    required: false,
  })
  caption?: string;

  @ApiProperty({
    description: 'Tipo de mídia',
    enum: ['IMAGE', 'VIDEO', 'CAROUSEL_ALBUM'],
    example: 'IMAGE',
  })
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';

  @ApiProperty({
    description: 'URL da mídia',
    example: 'https://scontent.cdninstagram.com/v/...',
  })
  media_url: string;

  @ApiProperty({
    description: 'Link permanente do post no Instagram',
    example: 'https://www.instagram.com/p/ABC123/',
  })
  permalink: string;

  @ApiProperty({
    description: 'Número de curtidas',
    example: 50000,
    required: false,
  })
  like_count?: number;

  @ApiProperty({
    description: 'Número de comentários',
    example: 1000,
    required: false,
  })
  comments_count?: number;

  @ApiProperty({
    description: 'Data e hora de publicação (formato ISO 8601)',
    example: '2025-01-01T12:00:00+0000',
  })
  timestamp: string;

  @ApiProperty({
    description: 'Itens do carrossel (apenas para CAROUSEL_ALBUM)',
    type: [InstagramMediaChildDto],
    required: false,
  })
  children?: InstagramMediaChildDto[];
}
