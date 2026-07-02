import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey || apiKey !== process.env.API_KEY)
      throw new UnauthorizedException(
        'API key is missing (A chave de API está faltando.)',
      );
    return true; //deixa passar para o próximo passo (controller, guard, interceptor, etc.) da requisição. Se você retornar false, o NestJS vai bloquear a requisição e retornar um erro 403 Forbidden.
  }
}
