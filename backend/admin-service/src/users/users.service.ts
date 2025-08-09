import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, ILike, Repository } from 'typeorm';
import { AdminUserEntity } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(AdminUserEntity)
    private readonly repo: Repository<AdminUserEntity>,
  ) {}

  list(params: { from?: string; to?: string; q?: string }) {
    const where: any = {};
    if (params.q) where.email = ILike(`%${params.q}%`);
    if (params.from && params.to) where.createdAt = Between(new Date(params.from), new Date(params.to));
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async update(uid: string, dto: Partial<{ email: string; roles: string[]; disabledRoles: string[] }>) {
    const user = await this.repo.findOne({ where: { uid } });
    if (!user) return null;
    Object.assign(user, dto);
    return this.repo.save(user);
  }

  async remove(uid: string) {
    const user = await this.repo.findOne({ where: { uid } });
    if (!user) return null;
    await this.repo.remove(user);
    return true;
  }
}


