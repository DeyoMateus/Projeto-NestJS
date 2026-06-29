import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProdutosController } from './produtos.controller';
import { ProdutosService } from './produtos.service';
import { Produto } from './entities/produto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Produto])], //Registrat o Repositório
  controllers: [ProdutosController], // rotas desse módulo
  providers: [ProdutosService], // serviços desse módulo
})
export class ProdutosModule {}
