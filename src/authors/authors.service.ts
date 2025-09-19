import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Author } from 'src/entities/author.entity';
import { CreateAuthorDto } from 'src/dto/create.author.dto';
import { UpdateAuthorDto } from 'src/dto/update.author.dto';

@Injectable()
export class AuthorsService {
  constructor(
    @InjectRepository(Author) private readonly authorRepo: Repository<Author>,
  ) {}

  async createAuthor(dto: CreateAuthorDto): Promise<Author> {
    const author = this.authorRepo.create({
      name: dto.name,
      bio: dto.bio,
      birthdate: dto.birthdate ? new Date(dto.birthdate) : null,
    });
    return await this.authorRepo.save(author);
  }

  async updateAuthor(id: string, dto: UpdateAuthorDto): Promise<Author> {
    const author = await this.authorRepo.findOne({ where: { id: id } });
    if (!author) {
      throw new NotFoundException('author with id not found');
    }
    Object.assign(author, {
      ...dto,
      birthdate: dto.birthdate ? new Date(dto.birthdate) : author.birthdate,
    });
    return await this.authorRepo.save(author);
  }

  async deleteAuthor(id: string): Promise<{ message: string }> {
    const author = await this.authorRepo.findOne({ where: { id: id } });
    if (!author) {
      throw new NotFoundException('author with id not found');
    }
    await this.authorRepo.remove(author);
    return {
      message: 'author deleted successfully',
    };
  }

  async getAuthors(): Promise<Author[]> {
    const authors = await this.authorRepo.find();
    return authors;
  }

  async getAuthor(id: string): Promise<Author> {
    const author = await this.authorRepo.findOne({ where: { id: id } });
    if (!author) {
      throw new NotFoundException('author with id not found');
    }
    return author;
  }
}
