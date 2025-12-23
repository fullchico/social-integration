import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthCheckDto } from './dto/health-check.dto';

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({
    summary: 'Health Check',
    description: 'Verifica se a aplicação está rodando corretamente',
  })
  @ApiResponse({
    status: 200,
    description: 'Aplicação está saudável',
    type: HealthCheckDto,
  })
  check(): HealthCheckDto {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      service: 'social-integration-api',
      version: process.env.npm_package_version || '1.0.0',
    };
  }
}
