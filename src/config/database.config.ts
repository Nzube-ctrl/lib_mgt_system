import { User } from 'src/entities/user.entity';
import { Author } from 'src/entities/author.entity';
import { BorrowRecord } from 'src/entities/borrow.record.entity';
import { Book } from 'src/entities/book.entity';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export const databaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  return {
    type: 'postgres',
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT'),
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_NAME'),
    entities: [User, Author, Book, BorrowRecord],
    autoLoadEntities: true,
    synchronize: true,
  };
};
