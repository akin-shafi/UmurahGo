import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { PaymentGateway } from '../interfaces/payment-gateway.interface';

@Injectable()
export class PaystackService implements PaymentGateway, OnModuleInit {
  private secretKey!: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  onModuleInit() {
    const key = this.configService.get<string>('PAYSTACK_SECRET_KEY');
    if (!key) throw new Error('PAYSTACK_SECRET_KEY is required');
    this.secretKey = key;
  }

  async initializePayment(email: string, amount: number, reference: string) {
    const response = await firstValueFrom(
      this.httpService.post(
        'https://api.paystack.co/transaction/initialize',
        { email, amount: amount * 100, reference },
        { headers: { Authorization: `Bearer ${this.secretKey}` } },
      ),
    );
    return response.data.data;
  }

  async verifyPayment(reference: string) {
    const response = await firstValueFrom(
      this.httpService.get(
        `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
        { headers: { Authorization: `Bearer ${this.secretKey}` } },
      ),
    );
    const data = response.data.data;
    return {
      status: data.status === 'success',
      amount: data.amount / 100,
      ...data,
    };
  }
}
