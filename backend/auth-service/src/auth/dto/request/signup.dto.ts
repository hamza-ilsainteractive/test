import { IsArray, IsEmail, IsOptional, IsString, ArrayNotEmpty } from 'class-validator';

export class SignupRequestDto {
  @IsString()
  uid!: string; // Firebase UID from client after signup

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  roles!: string[]; // initial roles, e.g., ['user'] or ['user','admin']
}


