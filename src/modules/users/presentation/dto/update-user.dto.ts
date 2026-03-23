import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
    @ApiPropertyOptional({ example: 'Ana Silva' })
    name?: string;

    @ApiPropertyOptional({ example: 'ana@email.com' })
    email?: string;
}
