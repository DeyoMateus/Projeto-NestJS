import { Injectable } from '@nestjs/common';

//Iterface define o formato de um produto
export interface Categoria {
  id: number;
  nome: string;
}

@Injectable() // diz: "NestJS, você pode injetar esse cara em outros lugares"
export class CategoriasService {
  //Banco de dados temporario
  private categorias: Categoria[] = [
    { id: 1, nome: 'Eletrônicos' },
    { id: 2, nome: 'Periféricos' },
    { id: 3, nome: 'Acessórios' },
  ];

  findAll(): Categoria[] {
    return this.categorias;
  }

  findOne(id: number): Categoria | undefined {
    return this.categorias.find((c) => c.id === id);
  }
}
