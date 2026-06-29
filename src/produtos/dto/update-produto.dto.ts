import {
  IsString,
  IsNumber,
  IsOptional,
  Min,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';

export class UpdateProdutoDto {
  @IsOptional() // campo opcional pode ou não vir
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome?: string;

  @IsOptional()
  @IsNumber()
  @Min(0.01)
  preco?: number;
}
