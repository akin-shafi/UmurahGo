import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { Payment } from '../payments/payment.entity';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  // Track a payment
  @Post('track-payment')
  async trackPayment(@Body() payment: Payment) {
    return this.analyticsService.trackPayment(payment);
  }

  // Get revenue for a package
  @Get('package/:packageId/revenue')
  async getPackageRevenue(@Param('packageId') packageId: string) {
    return this.analyticsService.getPackageRevenue(packageId);
  }

  // Get total revenue
  @Get('total-revenue')
  async getTotalRevenue() {
    return this.analyticsService.getTotalRevenue();
  }

  // Get analytics for a user
  @Get('user/:userId')
  async getUserAnalytics(@Param('userId') userId: string) {
    return this.analyticsService.getUserAnalytics(userId);
  }
}