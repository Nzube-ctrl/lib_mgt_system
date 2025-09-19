import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Book, BookStatus } from 'src/entities/book.entity';
import { Repository } from 'typeorm';
import { CreateBookDto } from 'src/dto/create.book.dto';
import { UpdateBookDto } from 'src/dto/update.book.dto';
import { PaginationService } from 'src/utils/pagination.service';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book) private readonly bookRepo: Repository<Book>,
    private readonly paginationService: PaginationService,
  ) {}

  async createBook(dto: CreateBookDto): Promise<Book> {
    const book = this.bookRepo.create(dto);
    return this.bookRepo.save(book);
  }
  async getAllBooks(
    page = 1,
    limit = 10,
    sort?: string,
    order: 'ASC' | 'DESC' = 'ASC',
    filters: any = {},
  ) {
    return this.paginationService.paginate(this.bookRepo, page, limit, {
      sort,
      order,
      filters,
    });
  }

  async getBook(id: string): Promise<Book> {
    const book = await this.bookRepo.findOne({ where: { id: id } });
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return book;
  }

  async updateBook(id: string, dto: UpdateBookDto): Promise<Book> {
    const book = await this.getBook(id);
    Object.assign(book, dto);
    return this.bookRepo.save(book);
  }

  async deleteBook(id: string): Promise<{ message: string }> {
    const result = await this.bookRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Book not found');
    }
    return {
      message: 'Book deleted successfully',
    };
  }

  async borrowBook(id: string): Promise<Book> {
    const book = await this.getBook(id);
    if (book.status === BookStatus.BORROWED) {
      throw new BadRequestException('Book is already borrowed');
    }
    book.status = BookStatus.BORROWED;
    return this.bookRepo.save(book);
  }

  async returnBook(id: string): Promise<Book> {
    const book = await this.getBook(id);
    if (book.status === BookStatus.AVAILABLE) {
      throw new BadRequestException('Book is not borrowed');
    }
    book.status = BookStatus.AVAILABLE;
    return this.bookRepo.save(book);
  }
}
