import {
  Controller,
  Get,
  Param,
  UseGuards,
  Delete,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from 'src/entities/user.entity';
import { Roles } from 'src/decorators/decorators.role';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

// @Roles(Role.ADMIN)
// @UseGuards(RolesGuard)
// @UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}

  // @Get('')
  // async getAllUsers() {
  //   return this.userService.getAllUsers();
  // }

  @Get()
  async getAllBooks(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sort') sort?: string,
    @Query('order') order: 'ASC' | 'DESC' = 'ASC',
    @Query() filters?: Record<string, any>,
  ) {
    return this.userService.getAllUsers(
      Number(page),
      Number(limit),
      sort,
      order,
      filters,
    );
  }

  @Get(':id')
  async getUser(@Param('id') id: string) {
    return this.userService.getUser(id);
  }

  @Delete('id')
  async deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(id);
  }
}
