import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsDateString,
  IsUrl,
  IsEnum,
  IsOptional,
} from 'class-validator';
import { BookStatus } from 'src/entities/book.entity';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  isbn: string;

  @IsDateString()
  @IsNotEmpty()
  published_date: Date;

  @IsUUID()
  @IsNotEmpty()
  @IsOptional()
  authorId?: string;

  @IsEnum(BookStatus)
  status: BookStatus;
}
