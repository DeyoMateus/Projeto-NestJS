import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
  UseGuards,
  UseFilters,
} from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
//import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

//@UseGuards(ApiKeyGuard) //Protege todas as rotas do controller com o guard de API KEY. Se voce quiser proteger apenas uma rota, coloque o @UseGuards() na frente do método da rota.
@Controller('produtos') // todas as rotas aqui começam com /produtos
@UseFilters(new HttpExceptionFilter()) //aplica o filtro de exceções para todas as rotas do controller. Se você quiser aplicar apenas em uma rota, coloque o @UseFilters() na frente do método da rota.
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
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createProdutoDto: CreateProdutoDto) {
    return this.produtosService.create(createProdutoDto);
  }
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() updateProdutoDto: UpdateProdutoDto) {
    return this.produtosService.update(Number(id), updateProdutoDto);
  }

  //DELETE /produtos/1 -> Remove por ID
  @Roles(['admin'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.produtosService.remove(Number(id));
    return { mensagem: `Produto ${id} removido com sucesso` };
  }
}
