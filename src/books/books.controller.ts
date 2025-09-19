import {
  Controller,
  Get,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Post,
  Query,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from 'src/dto/create.book.dto';
import { UpdateBookDto } from 'src/dto/update.book.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { Roles } from 'src/decorators/decorators.role';
import { Role } from 'src/entities/user.entity';

@UseGuards(JwtAuthGuard)
@Controller('books')
export class BooksController {
  constructor(private readonly bookService: BooksService) {}

  @Roles(Role.ADMIN, Role.LIBRARIAN)
  @UseGuards(RolesGuard)
  @Post('')
  async createBook(@Body() dto: CreateBookDto) {
    return this.bookService.createBook(dto);
  }

  @Get()
  async getAllBooks(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sort') sort?: string,
    @Query('order') order: 'ASC' | 'DESC' = 'ASC',
    @Query() filters?: Record<string, any>,
  ) {
    return this.bookService.getAllBooks(
      Number(page),
      Number(limit),
      sort,
      order,
      filters,
    );
  }

  @Get(':id')
  async getBook(@Param('id') id: string) {
    return this.bookService.getBook(id);
  }

  @Roles(Role.ADMIN, Role.LIBRARIAN)
  @UseGuards(RolesGuard)
  @Put(':id')
  async updateBook(@Param('id') id: string, @Body() dto: UpdateBookDto) {
    return this.bookService.updateBook(id, dto);
  }

  @Roles(Role.ADMIN, Role.LIBRARIAN)
  @UseGuards(RolesGuard)
  @Delete(':id')
  async deleteBook(@Param('id') id: string) {
    return this.bookService.deleteBook(id);
  }
}
