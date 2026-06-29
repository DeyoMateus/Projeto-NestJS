import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';

@Controller('produtos') // todas as rotas aqui começam com /produtos
export class ProdutosController {
  // Injeção de dependência: NestJS entrega o serviço pronto
  //você não cria "new ProdutosService()" - o Nest faz isso

  constructor(private readonly produtosService: ProdutosService) {}

  //GET /produtos -> lista todos
  @Get()
  findAll() {
    return this.produtosService.findAll();
  }

  //Get /produtos / 1 -> busca por ID
  // @Param('id') captura o :id da URL e cola na variável
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const produto = await this.produtosService.findOne(Number(id)); //define produto a partir da busca pelo ID
    //Se "produto" for undefined
    if (!produto) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);
      //lança o NotFoundExceptiom
    }
    //retorna produto
    return produto;
  }

  // POST /produtos -> cria um novo produto
  // @Body() captura o corpo JSON da requisição
  @Post()
  create(@Body() createProdutoDto: CreateProdutoDto) {
    return this.produtosService.create(createProdutoDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateProdutoDto: UpdateProdutoDto) {
    return this.produtosService.update(Number(id), updateProdutoDto);
  }

  //DELETE /produtos/1 -> Remove por ID
  @Delete(':id')
  remove(@Param('id') id: string) {
    const removido = this.produtosService.remove(Number(id));
    return { sucesso: removido };
  }
}
