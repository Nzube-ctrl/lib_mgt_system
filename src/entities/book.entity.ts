import {
  PrimaryGeneratedColumn,
  Column,
  Entity,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Author } from './author.entity';
import { BorrowRecord } from './borrow.record.entity';

export enum BookStatus {
  AVAILABLE = 'Available',
  BORROWED = 'Borrowed',
}

@Entity()
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false, default: 'Untitled' })
  title: string;

  @Column({ unique: true })
  isbn: string;

  @Column({ type: 'date' })
  published_date: Date;

  @Column({ type: 'enum', enum: BookStatus, default: BookStatus.AVAILABLE })
  status: BookStatus;

  @Column({ type: 'uuid' })
  authorId: string; // FK field for queries and inserts

  @ManyToOne(() => Author, (author) => author.books, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'authorId' })
  author: Author;

  @OneToMany(() => BorrowRecord, (record) => record.book)
  borrowRecords: BorrowRecord[];
}
