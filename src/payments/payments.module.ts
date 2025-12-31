// src/payments/payments.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PaymentsService } from './payments.service';
import { Payment } from './payment.entity';
import { PaystackModule } from './paystack/paystack.module';
import { FlutterwaveModule } from './flutterwave/flutterwave.module';
import { PaystackService } from './paystack/paystack.service';
import { FlutterwaveService } from './flutterwave/flutterwave.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Payment]),
    ConfigModule,
    PaystackModule,      // ← Provides PaystackService + HttpModule
    FlutterwaveModule,   // ← Provides FlutterwaveService + HttpModule
  ],
  providers: [
    PaymentsService,
    // REMOVE THESE TWO LINES:
    // PaystackService,
    // FlutterwaveService,
    {
      provide: 'PAYMENT_GATEWAY',
      useFactory: (
        configService: ConfigService,
        paystackService: PaystackService,
        flutterwaveService: FlutterwaveService,
      ) => {
        const gateway = configService.get<string>('PAYMENT_GATEWAY', 'paystack').toLowerCase();
        return gateway === 'flutterwave' ? flutterwaveService : paystackService;
      },
      inject: [ConfigService, PaystackService, FlutterwaveService],
    },
  ],
  exports: [PaymentsService],
})
export class PaymentsModule {}