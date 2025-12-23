import { IsNotEmpty, IsNumber, IsOptional, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class GetProfileDto {
  @ApiProperty({
    description: 'Nome de usuário do Instagram (sem @)',
    example: 'cristiano',
  })
  @IsNotEmpty({ message: 'Username é obrigatório' })
  username: string;

  @ApiProperty({
    description: 'Número de posts a retornar',
    example: 15,
    minimum: 1,
    maximum: 100,
    default: 15,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1, { message: 'Limite mínimo é 1' })
  @Max(100, { message: 'Limite máximo é 100' })
  limit?: number = 15;
}
