import { Injectable, UnauthorizedException } from '@nestjs/common';
import { User } from 'src/entities/user.entity';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcryptjs';
import { RegisterDto } from 'src/dto/register.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from 'src/dto/login.dto';
import { Role } from 'src/entities/user.entity';
import { instanceToPlain } from 'class-transformer';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.userService.findOne(username);
    if (user && user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async hashPassword(password: string) {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(password, salt);
  }

  async comparePassword(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }

  async register(registerDto: RegisterDto) {
    const { name, email, password, role } = registerDto;
    const existingUser = await this.userRepo.findOne({ where: { email } });
    if (existingUser) {
      throw new UnauthorizedException(`Email already in use`);
    }
    const hashedPassword = await this.hashPassword(password);
    const newUser = this.userRepo.create({
      name,
      email,
      password: hashedPassword,
      role: role ?? Role.MEMBER,
    });
    await this.userRepo.save(newUser);
    const payload = {
      sub: newUser.id,
      email: newUser.email,
      role: newUser.role,
    };
    return {
      message: `Registration successful`,
      data: instanceToPlain(newUser),
      access_token: this.jwtService.sign(payload),
    };
  }

  async login(loginDto: LoginDto) {
    const { name, email, password } = loginDto;
    const user = await this.userRepo.findOne({
      where: email ? { email } : { name },
    });
    if (!user) {
      throw new UnauthorizedException(`Invalid credentials`);
    }
    const isMatch = await this.comparePassword(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException(`Invalid credentials`);
    }
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      message: `Login successful`,
      access_token: this.jwtService.sign(payload),
    };
  }
}
