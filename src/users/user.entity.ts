import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ unique: true })
  email: string;

  @Column()
  senha: string; // vai armazenar a senha criptografada do usuario

  @Column({ default: 'user' })
  role: string; // 'user' ou 'admin'

  @CreateDateColumn()
  criadoEm: Date;
}
