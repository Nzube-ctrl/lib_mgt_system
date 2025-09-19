import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  MaxLength,
  IsEnum,
  IsOptional,
} from 'class-validator';

export enum Role {
  ADMIN = 'Admin',
  LIBRARIAN = 'Librarian',
  MEMBER = 'Member',
}

export class RegisterDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  // @IsEnum(Role, { each: true })
  // roles: Role[];
}
