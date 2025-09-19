import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { UsersController } from './users.controller';
import { PaginationService } from 'src/utils/pagination.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, PaginationService],
  exports: [UsersService, PaginationService],
  controllers: [UsersController],
})
export class UsersModule {}
