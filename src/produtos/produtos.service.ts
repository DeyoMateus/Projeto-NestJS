import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Produto } from './entities/produto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProdutosService {
  constructor(
    @InjectRepository(Produto)
    private readonly produtoRepository: Repository<Produto>,
  ) {}

  // Retorna todos os produtos
  findAll(): Promise<Produto[]> {
    return this.produtoRepository.find();
  }
  // Retorna um produto pelo ID
  findOne(id: number): Promise<Produto | null> {
    return this.produtoRepository.findOneBy({ id });
  }

  //Criar um novo produto
  async create(dto: CreateProdutoDto): Promise<Produto> {
    const produto = this.produtoRepository.create(dto);
    return this.produtoRepository.save(produto);
  }

  async update(id: number, dto: UpdateProdutoDto): Promise<Produto> {
    const produto = await this.produtoRepository.findOneBy({ id });
    if (!produto)
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);

    //atualida só os campos que vieram do DTO
    if (dto.nome !== undefined) produto.nome = dto.nome;
    if (dto.preco !== undefined) produto.preco = dto.preco;

    Object.assign(produto, dto);
    return this.produtoRepository.save(produto);
  }

  //Remove um produto
  async remove(id: number): Promise<void> {
    const produto = await this.produtoRepository.findOneBy({ id });
    if (!produto)
      throw new NotFoundException(`Produto com ID${id} não encontrado`);
    await this.produtoRepository.remove(produto);
  }
}
