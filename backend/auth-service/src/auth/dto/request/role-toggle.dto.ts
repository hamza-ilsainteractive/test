import { IsString } from 'class-validator';

export class RoleToggleRequestDto {
  @IsString()
  uid!: string;

  @IsString()
  role!: string;
}


