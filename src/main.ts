import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';  // ← Must match filename exactly
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import basicAuth from 'express-basic-auth'; 
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3000;

  // Enable CORS
  app.enableCors();

  // Global API prefix
  app.setGlobalPrefix('api');

  // Protect Swagger UI with basic auth (username: admin, password: supersecret)
  app.use(['/docs', '/docs-json'], basicAuth({
    challenge: true,
    users: { 'admin': 'supersecret' },
  }));

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Hajj/Umrah Platform API')
    .setDescription('API with PostgreSQL, Payments, Wallet, Analytics, and Basic Auth')
    .setVersion('1.0')
    .addBasicAuth() // Enables Basic Auth in Swagger UI
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}/api`);
  console.log(`📄 Swagger docs available at: http://localhost:${port}/docs`);
}

bootstrap();
