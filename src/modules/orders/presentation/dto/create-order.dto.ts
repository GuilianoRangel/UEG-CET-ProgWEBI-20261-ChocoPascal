import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, IsNumber, Min } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ example: 10, description: 'Quantidade de ovos de Páscoa' })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ example: 'Chocolate ao leite', description: 'Sabor do ovo' })
  @IsString()
  flavor: string;

  @ApiProperty({ example: 150.0, description: 'Preço total' })
  @IsNumber()
  @Min(0)
  price: number;
}
