import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { PerformanceInterceptor } from './common/interceptors/performace.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //remove campos que não estão no DTO automaticamente
      forbidNonWhitelisted: true, // rejeita requeisição se vier campo extra
      transform: true, // converte tipos automaticamente (string "1" -> number 1)
    }),
  );

  app.useGlobalInterceptors(
    new ResponseInterceptor(),
    new PerformanceInterceptor(),
  );

  app.useGlobalFilters(new HttpExceptionFilter()); //Assim qualquer erro em qualquer rota da aplicação vai retornar no mesmo formato padronizado.

  await app.listen(process.env.PORT ?? 3000);
  console.log('Servidor rodando em http://localhost:3000');
}
bootstrap().catch(console.error);
