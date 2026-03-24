import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Patch,
  Put,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UsersService } from '../application/users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Cria um usuário' })
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto.name, dto.email);
  }

  @Get()
  @ApiOperation({ summary: 'Lista usuários' })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiParam({ name: 'id', example: 1 })
  @ApiOperation({ summary: 'Busca usuário por id' })
  async findById(@Param('id') id: string) {
    return this.usersService.findById(Number(id));
  }

  @Put(':id')
  @ApiParam({ name: 'id', example: 1 })
  @ApiOperation({ summary: 'Edita dados de um usuário' })
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(Number(id), dto.name, dto.email);
  }

  @Patch(':id/deactivate')
  @ApiParam({ name: 'id', example: 1 })
  @ApiOperation({ summary: 'Desativa um usuário' })
  deactivate(@Param('id') id: string) {
    return this.usersService.deactivate(Number(id));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', example: 1 })
  @ApiOperation({ summary: 'Remove um usuário' })
  delete(@Param('id') id: string) {
    return this.usersService.delete(Number(id));
  }

  @Get(':id/details')
  @ApiParam({ name: 'id', example: 1 })
  @ApiOperation({ summary: 'Busca usuário com pedidos pendentes' })
  findByIdWithPendingOrders(@Param('id') id: string) {
    return this.usersService.findByIdWithPendingOrders(Number(id));
  }
}
