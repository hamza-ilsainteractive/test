import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  uid!: string; // Firebase UID

  @Column({ type: 'varchar', array: true, default: () => 'ARRAY[]::varchar[]' })
  roles!: string[];

  @Column({ name: 'disabled_roles', type: 'varchar', array: true, default: () => 'ARRAY[]::varchar[]' })
  disabledRoles!: string[];

  @Column({ nullable: true })
  email?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}


