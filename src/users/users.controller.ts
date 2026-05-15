import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  GetUsers() {
    return this.usersService.find();
  }

  @Get(':id')
  GetUser(@Param('id') id: string) {
    return this.usersService.findOne(parseInt(id));
  }

  @Post()
  CreateUser(@Body() body: CreateUserDto) {
    const user = this.usersService.create(body.name, body.email, body.password);
    return user;
  }

  @Patch(':id')
  UpdateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.usersService.update(parseInt(id), body);
  }

  @Delete(':id')
  DeleteUser(@Param('id') id: string) {
    return this.usersService.remove(parseInt(id));
  }
}
