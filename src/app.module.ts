import { ProdutosModule } from './produtos/produtos.module';
import { CategoriasModule } from './categorias/categorias.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    //carrega o .env globalmente em toda aplicação
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    //configura o banco usando as variáveis de ambiente
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USER'),
        password: String(config.get<string>('DB_PASSWORD')),
        database: config.get<string>('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true /*apenas em desenvolvimento O synchronize: true faz com que o TypeORM atualize
                            automaticamente o banco de dados para refletir as mudanças nas suas entidades (tabelas).
                            Em produção utilize migrations*/,
        autoLoadEntities: true, // OPÇÃO PARA CARREGAR ENTIDADES AUTOMATICAMENTE
        logging: true,
      }),
    }),

    //Módulos da aplicação
    ProdutosModule,
    CategoriasModule,
    UsersModule,
    AuthModule,
    UsersModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*'); //aplica o middleware para todas as rotas da aplicação. O '*' é um coringa que representa todas as rotas.
  }
}
