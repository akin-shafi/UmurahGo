import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  packageId: string;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'varchar' })
  type: 'deposit' | 'full' | 'registration';

  @Column({ unique: true })
  reference: string;

  @Column({ default: 'Paystack' })
  gateway: string;

  @Column({ default: 'pending' })
  status: 'pending' | 'success' | 'failed' | 'refunded';

  @Column({ default: false })
  paid: boolean;

  @Column({ nullable: true })
  paidAt: Date | null;

  @Column({ default: false })
  refunded: boolean;

  @Column({ type: 'json', nullable: true })
  gatewayData: any;

  @CreateDateColumn()
  createdAt: Date;
}
