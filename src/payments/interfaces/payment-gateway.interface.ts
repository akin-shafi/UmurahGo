export interface PaymentGateway {
  initializePayment(
    email: string,
    amount: number,
    reference: string,
    metadata?: Record<string, any>,
  ): Promise<any>;

  verifyPayment(reference: string): Promise<{
    status: boolean;
    amount: number;
    [key: string]: any;
  }>;
}
