import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //remove campos que não estão no DTO automaticamente
      forbidNonWhitelisted: true, // rejeita requeisição se vier campo extra
      transform: true, // converte tipos automaticamente (string "1" -> number 1)
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
  console.log('Servidor rodando em http://localholst:3000');
}
bootstrap().catch(console.error);
