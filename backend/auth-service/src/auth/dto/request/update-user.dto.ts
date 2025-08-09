import { IsArray, IsEmail, IsOptional, IsString } from 'class-validator';

export class UpdateUserRequestDto {
  @IsEmail()
  @IsOptional()
  email?: string;

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  roles?: string[];
}


