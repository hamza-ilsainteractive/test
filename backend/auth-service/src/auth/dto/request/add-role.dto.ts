import { IsString } from 'class-validator';

export class AddRoleRequestDto {
  @IsString()
  uid!: string;

  @IsString()
  role!: string;
}


