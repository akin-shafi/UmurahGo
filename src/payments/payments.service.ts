import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import type { PaymentGateway } from './interfaces/payment-gateway.interface';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    @Inject('PAYMENT_GATEWAY')
    private readonly paymentGateway: PaymentGateway,
  ) {}

  async createPaymentIntent(
    userId: string,
    packageId: string,
    amount: number,
    type: 'deposit' | 'full' | 'registration',
    email: string,
    metadata?: Record<string, any>,
  ) {
    const reference = `PAY_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    const gatewayResponse = await this.paymentGateway.initializePayment(
      email,
      amount,
      reference,
      { userId, packageId, type, ...metadata },
    );

    const payment = this.paymentRepository.create({
      userId,
      packageId,
      amount,
      type,
      reference,
      gateway: this.paymentGateway.constructor.name.replace('Service', ''),
      status: 'pending',
      paid: false,
    });

    await this.paymentRepository.save(payment);

    return { payment, initialization: gatewayResponse };
  }

  async handleWebhookVerification(reference: string) {
    const payment = await this.paymentRepository.findOne({ where: { reference } });
    if (!payment) throw new NotFoundException(`Payment ${reference} not found`);

    if (payment.paid) return payment;

    const verified = await this.paymentGateway.verifyPayment(reference);

    if (verified.status) {
      payment.paid = true;
      payment.status = 'success';
      payment.paidAt = new Date();
      payment.gatewayData = verified;
    } else {
      payment.status = 'failed';
    }

    return this.paymentRepository.save(payment);
  }

  async getUserPayments(userId: string) {
    return this.paymentRepository.find({ where: { userId } });
  }

  async getPendingBalance(userId: string, packageId: string, totalAmount: number) {
    const payments = await this.paymentRepository.find({
      where: { userId, packageId, refunded: false, paid: true },
    });
    const paid = payments.reduce((sum, p) => sum + Number(p.amount), 0);
    return totalAmount - paid;
  }

  async refundPayment(id: string) {
    const payment = await this.paymentRepository.findOne({ where: { id } });
    if (!payment) throw new NotFoundException('Payment not found');
    payment.refunded = true;
    payment.status = 'refunded';
    return this.paymentRepository.save(payment);
  }
}
