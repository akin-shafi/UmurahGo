import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { Payment } from './payment.entity';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('initiate')
  async initiatePayment(
    @Body()
    body: {
      userId: string;
      packageId: string;
      amount: number;
      type: 'deposit' | 'full' | 'registration';
      email: string;
      metadata?: Record<string, any>;
    },
  ) {
    return this.paymentsService.createPaymentIntent(
      body.userId,
      body.packageId,
      body.amount,
      body.type,
      body.email,
      body.metadata,
    );
  }

  @Get('user/:userId')
  async getUserPayments(@Param('userId') userId: string) {
    return this.paymentsService.getUserPayments(userId);
  }

  @Get('user/:userId/package/:packageId/balance/:totalAmount')
  async getPendingBalance(
    @Param('userId') userId: string,
    @Param('packageId') packageId: string,
    @Param('totalAmount') totalAmount: string
  ) {
    return this.paymentsService.getPendingBalance(userId, packageId, Number(totalAmount));
  }

  @Post(':id/refund')
  async refundPayment(@Param('id') id: string) {
    return this.paymentsService.refundPayment(id);
  }
}