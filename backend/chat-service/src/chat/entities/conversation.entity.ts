import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ParticipantEntity } from './participant.entity';
import { MessageEntity } from './message.entity';

@Entity({ name: 'conversations', schema: 'chat' })
export class ConversationEntity {
  @PrimaryGeneratedColumn('uuid') id!: string;

  @Column({ name: 'is_group', default: false }) isGroup!: boolean;

  @Column({ nullable: true }) name?: string;

  @Column({ name: 'created_by' }) createdBy!: string; // uid

  @OneToMany(() => ParticipantEntity, (p) => p.conversation, { cascade: true })
  participants!: ParticipantEntity[];

  @OneToMany(() => MessageEntity, (m) => m.conversation)
  messages!: MessageEntity[];

  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt!: Date;
}


