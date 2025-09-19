import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from 'src/entities/book.entity';
import { PaginationService } from 'src/utils/pagination.service';

@Module({
  imports: [TypeOrmModule.forFeature([Book])],
  providers: [BooksService, PaginationService],
  controllers: [BooksController],
})
export class BooksModule {}
