import { IsNotEmpty, IsNumber, IsOptional, Max, Min } from 'class-validator';

export class GetProfileDto {
  @IsNotEmpty({ message: 'Username é obrigatório' })
  username: string;

  @IsOptional()
  @IsNumber()
  @Min(1, { message: 'Limite mínimo é 1' })
  @Max(100, { message: 'Limite máximo é 100' })
  limit?: number = 15;
}
