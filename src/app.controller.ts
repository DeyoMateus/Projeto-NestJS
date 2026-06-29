import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  // eslint-disable-next-line prettier/prettier
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('sobre')
  getSobre() {
    return {
      nome: 'Deyo',
      versao: '1.0.3',
      descricao: 'Minha primeira API em NestJS',
    };
  }
}
