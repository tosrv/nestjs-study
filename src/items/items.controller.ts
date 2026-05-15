import { Body, Controller, Post } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';

@Controller('items')
export class ItemsController {
  @Post()
  CreateItem(@Body() body: CreateItemDto) {
    return body;
  }
}
