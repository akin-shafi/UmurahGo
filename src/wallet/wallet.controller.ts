import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { WalletService } from './wallet.service';

@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  // Credit wallet
  @Post('credit/:userId')
  async credit(
    @Param('userId') userId: string,
    @Body() body: { amount: number; description?: string }
  ) {
    return this.walletService.credit(userId, body.amount, body.description);
  }

  // Debit wallet
  @Post('debit/:userId')
  async debit(
    @Param('userId') userId: string,
    @Body() body: { amount: number; description?: string }
  ) {
    return this.walletService.debit(userId, body.amount, body.description);
  }

  // Get balance
  @Get('balance/:userId')
  async getBalance(@Param('userId') userId: string) {
    return this.walletService.getBalance(userId);
  }

  // Get transaction history
  @Get('transactions/:userId')
  async getTransactions(@Param('userId') userId: string) {
    return this.walletService.getTransactions(userId);
  }
}