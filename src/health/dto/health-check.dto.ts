import { ApiProperty } from '@nestjs/swagger';

export class HealthCheckDto {
  @ApiProperty({
    description: 'Status da aplicação',
    example: 'ok',
    enum: ['ok', 'error'],
  })
  status: string;

  @ApiProperty({
    description: 'Timestamp da verificação',
    example: '2025-12-23T15:30:00.000Z',
  })
  timestamp: string;

  @ApiProperty({
    description: 'Tempo de execução em segundos',
    example: 12345.67,
  })
  uptime: number;

  @ApiProperty({
    description: 'Nome do serviço',
    example: 'social-integration-api',
  })
  service: string;

  @ApiProperty({
    description: 'Versão da aplicação',
    example: '1.0.0',
  })
  version: string;
}
