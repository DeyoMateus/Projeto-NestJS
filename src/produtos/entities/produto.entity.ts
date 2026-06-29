import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

//criando a tabela no banco de dados

@Entity('produtos') //nome da tabela do banco
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nome: string;

  @Column('decimal', { precision: 10, scale: 2 })
  preco: number;

  @CreateDateColumn() // o banco registra automaticamente quando cada produto foi criado, sem você fazer nada.
  criadoEm: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
