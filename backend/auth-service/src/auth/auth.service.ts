import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { UserEntity } from '../users/entities/user.entity';
import { SignupRequestDto } from './dto/request/signup.dto';
import { AddRoleRequestDto } from './dto/request/add-role.dto';
import { sendVerificationEmail, setUserRolesClaim } from './helpers';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly dataSource: DataSource,
    private readonly config: ConfigService,
  ) {}

  async signup(payload: SignupRequestDto) {
    const existing = await this.userRepo.findOne({ where: { uid: payload.uid } });
    if (existing) {
      return { message: 'User already exists', data: existing };
    }
    return this.dataSource.transaction(async (manager) => {
      const repo = manager.getRepository(UserEntity);
      const user = repo.create({ uid: payload.uid, email: payload.email, roles: payload.roles });
      const saved = await repo.save(user);

      if (saved.email) {
        try {
          await sendVerificationEmail(this.config, saved.email);
        } catch (err) {
          await manager.remove(saved);
          throw new BadRequestException('Failed to send verification email');
        }
      }

      await setUserRolesClaim(saved.uid, saved.roles);
      return { message: 'Signup successful', data: saved };
    });
  }

  async addRole(payload: AddRoleRequestDto) {
    const user = await this.userRepo.findOne({ where: { uid: payload.uid } });
    if (!user) throw new BadRequestException('User not found');
    if (user.roles.includes(payload.role)) {
      return { message: 'Role already assigned', data: user };
    }
    user.roles = [...user.roles, payload.role];
    const saved = await this.userRepo.save(user);
    await setUserRolesClaim(saved.uid, saved.roles);
    return { message: 'Role added', data: saved };
  }

  async updateUser(uid: string, dto: Partial<{ email: string; roles: string[] }>) {
    const user = await this.userRepo.findOne({ where: { uid } });
    if (!user) throw new BadRequestException('User not found');
    if (dto.email !== undefined) user.email = dto.email;
    if (dto.roles !== undefined) user.roles = dto.roles;
    const saved = await this.userRepo.save(user);
    await setUserRolesClaim(saved.uid, saved.roles);
    return { message: 'User updated', data: saved };
  }

  async toggleRole(uid: string, role: string, disable: boolean) {
    const user = await this.userRepo.findOne({ where: { uid } });
    if (!user) throw new BadRequestException('User not found');
    const set = new Set(user.disabledRoles || []);
    if (disable) set.add(role); else set.delete(role);
    user.disabledRoles = Array.from(set);
    const saved = await this.userRepo.save(user);
    // push disabledRoles to custom claims too for guard to check
    const userRecord = await (await import('firebase-admin')).auth().getUser(saved.uid).catch(() => null);
    if (userRecord) {
      const claims = (userRecord.customClaims || {}) as any;
      await (await import('firebase-admin')).auth().setCustomUserClaims(saved.uid, { ...claims, disabledRoles: saved.disabledRoles });
    }
    return { message: disable ? 'Role disabled' : 'Role enabled', data: saved };
  }

  async listUsers(params: { from?: string; to?: string; q?: string }) {
    const where: any = {};
    if (params.q) where.email = (await import('typeorm')).ILike(`%${params.q}%`);
    if (params.from && params.to) where.createdAt = (await import('typeorm')).Between(new Date(params.from), new Date(params.to));
    const users = await this.userRepo.find({ where, order: { createdAt: 'DESC' } });
    return { message: null, data: users };
  }

  async searchUsers(q: string) {
    const users = await this.userRepo.find({ where: { email: (await import('typeorm')).ILike(`%${q}%`) }, take: 10 });
    return { message: null, data: users };
  }

  async deleteUser(uid: string) {
    const user = await this.userRepo.findOne({ where: { uid } });
    if (!user) return { message: 'Not found', data: null };
    await this.userRepo.remove(user);
    return { message: 'Deleted', data: true };
  }
}


