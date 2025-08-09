import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from 'typeorm';
import { ConversationEntity } from './conversation.entity';

@Entity({ name: 'participants', schema: 'chat' })
@Unique(['conversationId', 'uid'])
export class ParticipantEntity {
  @PrimaryGeneratedColumn('uuid') id!: string;

  @Column({ name: 'conversation_id' }) conversationId!: string;

  @ManyToOne(() => ConversationEntity, (c) => c.participants, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'conversation_id' })
  conversation!: ConversationEntity;

  @Column() uid!: string;
  @Column({ default: false }) isAdmin!: boolean;

  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt!: Date;
}


