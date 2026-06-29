import {
  IsString,
  IsNumber,
  IsNotEmpty,
  Min,
  MaxLength,
} from 'class-validator';

export class CreateProdutoDto {
  @IsString() //deve ser texto
  @IsNotEmpty() // não pode ser vazio
  @MaxLength(100) //Máximo de 100 caracteres
  nome: string;

  @IsNumber() //deve ser número
  @Min(0.01) //Minimo de R$ 0,01
  preco: number;
}
