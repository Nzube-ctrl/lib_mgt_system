import { IsNotEmpty, IsEmail, ValidateIf, IsOptional } from 'class-validator';

export class LoginDto {
  //   @ValidateIf((o) => !o.username)
  @IsEmail()
  email: string;

  //   @ValidateIf((o) => !o.email)
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  password: string;
}
