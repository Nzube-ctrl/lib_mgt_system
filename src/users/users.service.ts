import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { instanceToPlain } from 'class-transformer';
import { PaginationService } from 'src/utils/pagination.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly paginationService: PaginationService,
  ) {}

  async findOne(username: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { name: username } });
    if (!user) {
      throw new NotFoundException(`User with name not found!`);
    }
    return user;
  }

  async getAllUsers(
    page = 1,
    limit = 10,
    sort?: string,
    order: 'ASC' | 'DESC' = 'ASC',
    filters: any = {},
  ) {
    return this.paginationService.paginate(this.userRepo, page, limit, {
      sort,
      order,
      filters,
    });
  }

  async getUser(id: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id: id } });
    if (!user) {
      throw new NotFoundException('user with id not found');
    }
    return user;
  }

  async deleteUser(id: string): Promise<string> {
    const user = await this.userRepo.findOne({ where: { id: id } });
    if (!user) {
      throw new NotFoundException('user with id not found');
    }
    await this.userRepo.remove(user);
    return 'User deleted successfully';
  }
}
