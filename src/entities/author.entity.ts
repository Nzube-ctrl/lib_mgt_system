import { PrimaryGeneratedColumn, Entity, Column, OneToMany } from 'typeorm';
import { Book } from './book.entity';

@Entity()
export class Author {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Column({ nullable: true, type: 'date' })
  birthdate?: Date;

  @OneToMany(() => Book, (book) => book.author)
  books: Book[];
}
