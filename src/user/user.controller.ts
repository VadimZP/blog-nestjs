import {
  Body,
  Controller,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from '@/user/dto/create-user.dto';
import { IUserResponse } from '@/user/types/user.types';
import { LoginDto } from '@/user/dto/login-user.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  async createUser(@Body('user') createUserDto: CreateUserDto): Promise<any> {
    return await this.userService.createUser(createUserDto);
  }

  @Post('login')
  @UsePipes(new ValidationPipe())
  async login(@Body('user') loginUserDto: LoginDto): Promise<IUserResponse> {
    const user = await this.userService.login(loginUserDto);

    return this.userService.generateUserResponse(user);
  }
}
