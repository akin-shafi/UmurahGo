import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Analytics {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  packageId: string;

  @Column('decimal', { default: 0 })
  amountPaid: number;

  @Column({ default: false })
  refunded: boolean;

  @CreateDateColumn()
  createdAt: Date;
}