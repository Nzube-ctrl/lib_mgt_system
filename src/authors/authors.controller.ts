import {
  Controller,
  Post,
  UseGuards,
  Body,
  Put,
  Param,
  Get,
  Delete,
} from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { Roles } from 'src/decorators/decorators.role';
import { Role } from 'src/entities/user.entity';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CreateAuthorDto } from 'src/dto/create.author.dto';
import { UpdateAuthorDto } from 'src/dto/update.author.dto';

@Roles(Role.ADMIN, Role.LIBRARIAN)
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('authors')
export class AuthorsController {
  constructor(private authorService: AuthorsService) {}

  @Post('')
  async createAuthor(@Body() dto: CreateAuthorDto) {
    return this.authorService.createAuthor(dto);
  }

  @Get('')
  async getAuthors() {
    return this.authorService.getAuthors();
  }

  @Get(':id')
  async getAuthor(@Param('id') id: string) {
    return this.authorService.getAuthor(id);
  }

  @Put(':id')
  async updateAuthor(@Param('id') id: string, @Body() dto: UpdateAuthorDto) {
    return this.authorService.updateAuthor(id, dto);
  }

  @Delete(':id')
  async deleteAuthor(@Param('id') id: string) {
    return this.authorService.deleteAuthor(id);
  }
}
