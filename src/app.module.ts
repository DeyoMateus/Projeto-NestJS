import { Module } from '@nestjs/common';
import { ProdutosModule } from './produtos/produtos.module';
import { CategoriasModule } from './categorias/categorias.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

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
        host: config.get<string>('DB_HOST') || 'localhost',
        port: config.get<number>('DB_PORT') || 5432,
        username: config.get<string>('DB_USER') || 'postgres',
        password: config.get<string>('DB_PASSWORD') || 'postgres',
        database: config.get<string>('DB_NAME') || 'minha_api',
        entities: [__dirname + '/**/*.entity.{ts,js'],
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
  ],
})
export class AppModule {}
