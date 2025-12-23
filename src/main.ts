import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  logger.log('🚀 Iniciando Social Integration API...');

  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  logger.log('✅ Validation Pipe configurado');

  const config = new DocumentBuilder()
    .setTitle('Social Integration API')
    .setDescription(
      'API de integração com redes sociais para obter dados de perfis de criadores de conteúdo',
    )
    .setVersion('1.0')
    .addTag('instagram', 'Endpoints de integração com Instagram Business')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  logger.log('📚 Swagger configurado em /api');

  const port = configService.get<number>('PORT', 3000);
  const host = configService.get<string>('HOST', '0.0.0.0');

  await app.listen(port, host);

  const displayHost = host === '0.0.0.0' ? 'localhost' : host;

  logger.log(`🌐 Servidor rodando em ${host}:${port}`);
  logger.log(`📖 Documentação Swagger: http://${displayHost}:${port}/api`);
  logger.log(`🔗 API Base URL: http://${displayHost}:${port}`);
  logger.log('✨ Aplicação iniciada com sucesso!');
}

void bootstrap();
