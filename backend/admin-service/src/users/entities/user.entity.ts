import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'users', schema: 'admin' })
export class AdminUserEntity {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column() uid!: string;
  @Column({ type: 'varchar', array: true, default: () => 'ARRAY[]::varchar[]' }) roles!: string[];
  @Column({ type: 'varchar', array: true, default: () => 'ARRAY[]::varchar[]', name: 'disabled_roles' }) disabledRoles!: string[];
  @Column({ nullable: true }) email?: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt!: Date;
}


