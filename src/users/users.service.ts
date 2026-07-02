import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}
  //busca por email - usado no login
  findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneBy({ email });
  }
  findById(id: number): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }
  async create(email: string, nome: string, senha: string): Promise<User> {
    //Verifica se email já existe
    const existe = await this.findByEmail(email);
    if (existe) throw new ConflictException('Email ou senha invalido');

    //nunca salva senha pura - sempre hash
    const hash = await bcrypt.hash(senha, 10); // 10 = rounds de criptografia

    const user = this.userRepository.create({ email, nome, senha: hash });
    return this.userRepository.save(user);
  }
}
