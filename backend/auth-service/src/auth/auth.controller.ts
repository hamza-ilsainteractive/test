import { Body, Controller, Get, Param, Patch, Post, UseGuards, Query, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupRequestDto } from './dto/request/signup.dto';
import { AddRoleRequestDto } from './dto/request/add-role.dto';
import { FirebaseAuthGuard } from '../common/guards/firebase-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RoleToggleRequestDto } from './dto/request/role-toggle.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() dto: SignupRequestDto) {
    return this.authService.signup(dto);
  }

  @Post('add-role')
  @UseGuards(FirebaseAuthGuard)
  @Roles('admin')
  async addRole(@Body() dto: AddRoleRequestDto) {
    return this.authService.addRole(dto);
  }

  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  async me() {
    return { message: null, data: { ok: true } };
  }

  @Patch(':uid')
  @UseGuards(FirebaseAuthGuard)
  @Roles('admin')
  async updateUser(@Param('uid') uid: string, @Body() dto: any) {
    return this.authService.updateUser(uid, dto);
  }

  @Post('role/disable')
  @UseGuards(FirebaseAuthGuard)
  @Roles('admin')
  async disableRole(@Body() dto: RoleToggleRequestDto) {
    return this.authService.toggleRole(dto.uid, dto.role, true);
  }

  @Post('role/enable')
  @UseGuards(FirebaseAuthGuard)
  @Roles('admin')
  async enableRole(@Body() dto: RoleToggleRequestDto) {
    return this.authService.toggleRole(dto.uid, dto.role, false);
  }

  @Get('users')
  @UseGuards(FirebaseAuthGuard)
  @Roles('admin')
  async listUsers(@Query('from') from?: string, @Query('to') to?: string, @Query('q') q?: string) {
    return this.authService.listUsers({ from, to, q });
  }

  @Get('search')
  @UseGuards(FirebaseAuthGuard)
  async search(@Query('q') q: string) {
    return this.authService.searchUsers(q || '');
  }

  @Delete(':uid')
  @UseGuards(FirebaseAuthGuard)
  @Roles('admin')
  async deleteUser(@Param('uid') uid: string) {
    return this.authService.deleteUser(uid);
  }
}


