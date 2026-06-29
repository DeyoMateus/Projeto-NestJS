import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Olá, NestJS! Minha primeira API está viva!';
  }
}
