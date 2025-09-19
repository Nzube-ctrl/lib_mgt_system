import { Module } from '@nestjs/common';
import { BorrowRecordService } from './borrow-record.service';
import { BorrowRecordController } from './borrow-record.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from 'src/entities/book.entity';
import { BorrowRecord } from 'src/entities/borrow.record.entity';
import { PaginationService } from 'src/utils/pagination.service';

@Module({
  imports: [TypeOrmModule.forFeature([Book, BorrowRecord])],
  providers: [BorrowRecordService, PaginationService],
  controllers: [BorrowRecordController],
  exports: [BorrowRecordService],
})
export class BorrowRecordModule {}
