import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PaystackService {
  private readonly secretKey: string;

  constructor(private readonly configService: ConfigService) {
    const key = this.configService.get<string>('PAYSTACK_SECRET_KEY');
    if (!key) {
      throw new Error('PAYSTACK_SECRET_KEY environment variable is not defined');
    }
    this.secretKey = key;
  }

  // Initialize a payment
  async initializePayment(email: string, amount: number, reference: string) {
    try {
      const response = await axios.post(
        'https://api.paystack.co/transaction/initialize',
        { email, amount: amount * 100, reference },
        { headers: { Authorization: `Bearer ${this.secretKey}` } }
      );
      return response.data.data;
    } catch (err) {
      throw new HttpException(err.response?.data || 'Paystack init error', HttpStatus.BAD_REQUEST);
    }
  }

  // Verify payment
  async verifyPayment(reference: string) {
    try {
      const response = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`, {
        headers: { Authorization: `Bearer ${this.secretKey}` },
      });
      return response.data.data;
    } catch (err) {
      throw new HttpException(err.response?.data || 'Paystack verify error', HttpStatus.BAD_REQUEST);
    }
  }
}
