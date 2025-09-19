import { PrimaryGeneratedColumn, Entity, Column, OneToMany } from 'typeorm';
import { BorrowRecord } from './borrow.record.entity';
import { Exclude } from 'class-transformer';

export enum Role {
  ADMIN = 'Admin',
  LIBRARIAN = 'Librarian',
  MEMBER = 'Member',
}

@Entity()
export class User {
  @Exclude()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ unique: true })
  email: string;

  @Exclude()
  @Column()
  password: string;

  @Column({ type: 'enum', enum: Role, default: Role.MEMBER })
  role: Role;

  @OneToMany(() => BorrowRecord, (record) => record.user)
  borrowRecords: BorrowRecord[];
}
