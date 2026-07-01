//Interceptor de performance — mede quanto tempo cada rota demora:

import {
  CallHandler,
  Injectable,
  NestInterceptor,
  ExecutionContext,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  sucesso: boolean;
  dados: T;
  timestamp: string;
}
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((dados: T) => ({
        sucesso: true,
        dados,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
