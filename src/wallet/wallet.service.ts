import { Injectable, NotFoundException } from '@nestjs/common';

export interface WalletTransaction {
  id?: string;
  userId: string;
  amount: number;
  type: 'credit' | 'debit';
  description?: string;
  createdAt?: Date;
}

@Injectable()
export class WalletService {
  private wallets: { [userId: string]: WalletTransaction[] } = {};

  // Credit wallet
  async credit(userId: string, amount: number, description?: string): Promise<WalletTransaction> {
    const tx: WalletTransaction = {
      id: (Math.random() * 1000000).toFixed(0),
      userId,
      amount,
      type: 'credit',
      description,
      createdAt: new Date(),
    };
    if (!this.wallets[userId]) this.wallets[userId] = [];
    this.wallets[userId].push(tx);
    return tx;
  }

  // Debit wallet
  async debit(userId: string, amount: number, description?: string): Promise<WalletTransaction> {
    const balance = await this.getBalance(userId);
    if (balance < amount) throw new Error('Insufficient funds');
    const tx: WalletTransaction = {
      id: (Math.random() * 1000000).toFixed(0),
      userId,
      amount,
      type: 'debit',
      description,
      createdAt: new Date(),
    };
    this.wallets[userId].push(tx);
    return tx;
  }

  // Get wallet balance
  async getBalance(userId: string): Promise<number> {
    const txs = this.wallets[userId] || [];
    return txs.reduce((sum, tx) => sum + (tx.type === 'credit' ? tx.amount : -tx.amount), 0);
  }

  // Get transaction history
  async getTransactions(userId: string): Promise<WalletTransaction[]> {
    return this.wallets[userId] || [];
  }
}