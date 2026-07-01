import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable() //avisa ao NestJS que essa classe pode ser gerenciada pelo sistema de Injeção de Dependência do framework (permitindo que ela seja injetada em módulos, por exemplo).
export class LoggerMiddleware implements NestMiddleware {
  //Linha 5: Define a classe LoggerMiddleware. O implements NestMiddleware é um contrato do TypeScript: ele obriga você a criar o método use() dentro da classe com a assinatura correta.
  private readonly logger = new Logger('HTTP');
  //Linha 6: Instancia o utilitário de logs do NestJS. Passar 'HTTP' como argumento faz com que todos os logs gerados por essa classe venham com a etiqueta [HTTP] no console, ajudando a identificar de onde veio o texto.

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl } = req;
    const start = Date.now();
    //Linha 10: É o método principal que o NestJS executa automaticamente quando uma rota passa por esse middleware. Ele recebe o objeto da requisição (req), da resposta (res) e a função next.
    //Linhas 11 e 12: Aqui o middleware "bate o cartão" da requisição. Ele extrai o método HTTP (GET, POST, etc.) e a URL que o usuário tentou acessar. Em seguida, o Date.now() salva o timestamp exato em milissegundos de quando a requisição chegou.

    // quando a resposta terminar, loga o resultado

    res.on('finish', () => {
      //Isso aqui é um Event Listener (ouvinte de eventos). A linha res.on('finish', ...) diz ao Node.js: "Olha, não faça nada agora. Mas no futuro, quando esta resposta estiver totalmente finalizada e enviada para o usuário (evento 'finish'), execute a função abaixo".
      const { statusCode } = res;
      const duration = Date.now() - start;
      this.logger.log(`${method} ${originalUrl} ${statusCode} - ${duration}ms`);
      //Este é o bloco que roda depois que o controlador já processou tudo. Ele pega o status code (ex: 200, 404, 500), calcula a duração subtraindo o tempo atual do tempo de início (start), e usa o this.logger.log para printar no console algo parecido com: GET /usuarios 200 - 15ms
    });

    next(); //passa para o proximo middleware/guard/controller Crucial. A função next() diz para o Express/NestJS: "Já fiz minha parte aqui na entrada, pode encaminhar essa requisição para o próximo passo (Guards, Interceptors ou o Controller final)". Se você esquecer de chamar o next(), a requisição do usuário vai ficar travada para sempre na tela carregando.
  }
}
