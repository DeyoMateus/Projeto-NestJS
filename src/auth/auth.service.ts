import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';

export interface UserPayload {
  id: number;
  email: string;
  nome: string;
  role: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // chamado pela LocalStrategy — verifica email e senha
  async validateUser(email: string, senha: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;

    const senhaCorreta = await bcrypt.compare(senha, user.senha);
    if (!senhaCorreta) return null;

    // retorna o usuário sem a senha
    const resultado = Object.fromEntries(
      Object.entries(user).filter(([key]) => key !== 'senha'),
    );
    return resultado;
  }

  // gera o token JWT após login válido
  login(user: UserPayload) {
    const payload = {
      sub: user.id, // sub = subject, convenção do JWT
      email: user.email,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      usuario: {
        id: user.id,
        email: user.email,
        nome: user.nome,
        role: user.role,
      },
    };
  }

  // registra um novo usuário
  async register(dto: RegisterDto) {
    const user = await this.usersService.create(dto.email, dto.nome, dto.senha);
    const resultado = Object.fromEntries(
      Object.entries(user).filter(([key]) => key !== 'senha'),
    );
    return resultado;
  }
}
