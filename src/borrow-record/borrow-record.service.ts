import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BorrowRecord } from 'src/entities/borrow.record.entity';
import { Book, BookStatus } from 'src/entities/book.entity';
import { Repository } from 'typeorm';
import { PaginationService } from 'src/utils/pagination.service';

@Injectable()
export class BorrowRecordService {
  constructor(
    @InjectRepository(BorrowRecord)
    private readonly recordRepo: Repository<BorrowRecord>,
    @InjectRepository(Book) private readonly bookRepo: Repository<Book>,
    private readonly paginationService: PaginationService,
  ) {}

  async getBorrowRecord(
    page = 1,
    limit = 10,
    sort?: string,
    order: 'ASC' | 'DESC' = 'ASC',
    filters: any = {},
  ) {
    return this.paginationService.paginate(this.recordRepo, page, limit, {
      sort,
      order,
      filters,
    });
  }

  async borrowBook(userId: string, bookId: string, due_at: Date) {
    const book = await this.bookRepo.findOne({ where: { id: bookId } });
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    if (book.status === BookStatus.BORROWED) {
      throw new BadRequestException('Book already borrowed');
    }
    book.status = BookStatus.BORROWED;
    await this.bookRepo.save(book);
    const record = this.recordRepo.create({ userId, bookId, due_at });
    return this.recordRepo.save(record);
  }

  async returnBook(userId: string, bookId: string): Promise<BorrowRecord> {
    const record = await this.recordRepo.findOne({
      where: { userId, bookId, returned_at: null },
    });
    if (!record) {
      throw new BadRequestException('No active borrow record found');
    }
    const book = await this.bookRepo.findOne({ where: { id: bookId } });
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    book.status = BookStatus.AVAILABLE;
    await this.bookRepo.save(book);

    record.returned_at = new Date();
    return this.recordRepo.save(record);
  }

  async getUserHistory(userId: string): Promise<BorrowRecord[]> {
    return this.recordRepo.find({
      where: { userId },
      relations: ['book'],
      order: { borrowed_at: 'DESC' },
    });
  }
}
