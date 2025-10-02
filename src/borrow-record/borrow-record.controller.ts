import {
  Controller,
  Post,
  Param,
  Body,
  UseGuards,
  Get,
  Req,
  Query,
} from '@nestjs/common';
import { BorrowRecordService } from './borrow-record.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { Roles } from 'src/decorators/decorators.role';
import { Role } from 'src/entities/user.entity';


@Controller('borrow-record')
export class BorrowRecordController {
  constructor(private readonly borrowRecordService: BorrowRecordService) {}

  @Get()
  async getBorrowRecord(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sort') sort?: string,
    @Query('order') order: 'ASC' | 'DESC' = 'ASC',
    @Query() filters?: Record<string, any>,
  ) {
    return this.borrowRecordService.getBorrowRecord(
      Number(page),
      Number(limit),
      sort,
      order,
      filters,
    );
  }

  @Roles(Role.MEMBER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post('borrow/:bookId')
  async borrowBook(
    @Req() req,
    @Param('bookId') bookId: string,
    @Body('due_at') due_at: Date,
  ) {
    return this.borrowRecordService.borrowBook(req.user.userId, bookId, due_at);
  }

  @Roles(Role.MEMBER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post('return/:bookId')
  async returnBook(@Req() req, @Param('bookId') bookId: string) {
    return this.borrowRecordService.returnBook(req.user.userId, bookId);
  }

  @Roles(Role.MEMBER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get('history/:userId')
  async getUserHistory(@Param('userId') userId: string) {
    return this.borrowRecordService.getUserHistory(userId);
  }
}
