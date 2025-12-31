import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { PaymentGateway } from '../interfaces/payment-gateway.interface';

@Injectable()
export class FlutterwaveService implements PaymentGateway, OnModuleInit {
  private secretKey!: string;
  private redirectUrl!: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  onModuleInit() {
    const key = this.configService.get<string>('FLUTTERWAVE_SECRET_KEY');
    const url = this.configService.get<string>('FLUTTERWAVE_REDIRECT_URL');
    if (!key) throw new Error('FLUTTERWAVE_SECRET_KEY is required');
    if (!url) throw new Error('FLUTTERWAVE_REDIRECT_URL is required');
    this.secretKey = key;
    this.redirectUrl = url;
  }

  async initializePayment(email: string, amount: number, reference: string, metadata?: any) {
    const response = await firstValueFrom(
      this.httpService.post(
        'https://api.flutterwave.com/v3/payments',
        {
          tx_ref: reference,
          amount,
          currency: 'NGN',
          redirect_url: this.redirectUrl,
          customer: { email },
          meta: metadata,
          customizations: { title: 'Package Payment' },
        },
        {
          headers: {
            Authorization: `Bearer ${this.secretKey}`,
            'Content-Type': 'application/json',
          },
        },
      ),
    );
    return response.data;
  }

  async verifyPayment(reference: string) {
    const response = await firstValueFrom(
      this.httpService.get(
        `https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${reference}`,
        { headers: { Authorization: `Bearer ${this.secretKey}` } },
      ),
    );
    const data = response.data.data;
    return {
      status: data.status === 'successful',
      amount: data.charged_amount,
      ...data,
    };
  }
}
