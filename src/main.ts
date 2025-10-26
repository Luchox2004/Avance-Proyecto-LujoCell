import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo global api para endpoints
  app.setGlobalPrefix('api');

  // Pipes globales para valiaciones DTO
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: false }));

  const config = new DocumentBuilder()
    .setTitle('Lujocell API')
    .setDescription('API para gestión de ventas de celulares y accesorios')
    .setVersion('0.1')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  // Montamos Swagger UI en la misma ruta /api
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Servidor corriendo en http://localhost:${port}/api`);
}
bootstrap();

