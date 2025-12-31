import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Analytics } from './analytics.entity';
import { Payment } from '../payments/payment.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Analytics)
    private readonly analyticsRepository: Repository<Analytics>,
  ) {}

  // Track a payment into analytics
  async trackPayment(payment: Payment) {
    const record = this.analyticsRepository.create({
      userId: payment.userId,
      packageId: payment.packageId,
      amountPaid: Number(payment.amount),
      refunded: payment.refunded,
    });
    return this.analyticsRepository.save(record);
  }

  // Get total revenue for a package
  async getPackageRevenue(packageId: string): Promise<number> {
    const payments = await this.analyticsRepository.find({ where: { packageId, refunded: false } });
    return payments.reduce((sum, p) => sum + Number(p.amountPaid), 0);
  }

  // Get total revenue for all packages
  async getTotalRevenue(): Promise<number> {
    const payments = await this.analyticsRepository.find({ where: { refunded: false } });
    return payments.reduce((sum, p) => sum + Number(p.amountPaid), 0);
  }

  // Get analytics per user
  async getUserAnalytics(userId: string): Promise<Analytics[]> {
    return this.analyticsRepository.find({ where: { userId } });
  }
}