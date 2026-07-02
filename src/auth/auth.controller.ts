import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { RegisterDto } from './dto/register.dto';
import { UserPayload } from './auth.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //Post/ auth/register - cadastra novo usuário
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  //Post /auth/login - valida email/senha retorna o JWT
  @UseGuards(LocalAuthGuard) //LocalStrategy valida antes de entrar aqui
  @Post('login')
  Login(@Request() req: { user: UserPayload }) {
    return this.authService.login(req.user);
  }
  @UseGuards(JwtAuthGuard)
  @Get('perfil')
  perfil(@Request() req: { user: UserPayload }) {
    return req.user;
  }
}
