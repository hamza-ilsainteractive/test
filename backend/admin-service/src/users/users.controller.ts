import { Body, Controller, Delete, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { FirebaseAuthGuard } from '../common/guards/firebase-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('admin/users')
@UseGuards(FirebaseAuthGuard)
@Roles('admin')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  list(@Query('from') from?: string, @Query('to') to?: string, @Query('q') q?: string) {
    return { message: null, data: this.usersService.list({ from, to, q }) };
  }

  @Patch(':uid')
  update(@Param('uid') uid: string, @Body() dto: any) {
    return { message: 'Updated', data: this.usersService.update(uid, dto) };
  }

  @Delete(':uid')
  remove(@Param('uid') uid: string) {
    return { message: 'Deleted', data: this.usersService.remove(uid) };
  }
}


