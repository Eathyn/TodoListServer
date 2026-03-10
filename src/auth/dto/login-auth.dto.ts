import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginAuthDto {
  @ApiProperty({ description: '邮箱', example: 'user@test.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: '密码', example: 'password' })
  @IsString()
  @MinLength(6)
  password: string;
}
