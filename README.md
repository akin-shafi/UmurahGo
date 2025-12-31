# UmurahGo Backend API

This is the backend for the UmurahGo Hajj/Umrah platform, built with NestJS and PostgreSQL. It supports user and operator apps, payment integrations (Paystack and Flutterwave), notifications, wallet management, and analytics.

## Features

- User authentication (JWT & Basic Auth)
- Profile management
- Package discovery and booking
- Payments & wallet system (deposit, full payment, registration fee)
- Notifications (email, push)
- Analytics and reports
- Operator management
- Swagger API documentation
- Rate limiting

## Tech Stack

- Node.js with NestJS
- PostgreSQL (TypeORM)
- Paystack & Flutterwave integration
- Swagger for API docs
- JWT authentication

## Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL database
- npm

### Installation

```bash
git clone <repo_url>
cd backend
npm install
```

### Environment Variables

Create a `.env` file with the following variables:

```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_db_password
DB_NAME=hajj_platform

JWT_SECRET=your_jwt_secret_here
JWT_EXPIRATION=3600s

PAYSTACK_SECRET_KEY=sk_test_your_paystack_secret_key
PAYSTACK_PUBLIC_KEY=pk_test_your_paystack_public_key
PAYSTACK_BASE_URL=https://api.paystack.co

FLUTTERWAVE_SECRET_KEY=your_flutterwave_secret_key
FLUTTERWAVE_SECRET_HASH=your_flutterwave_webhook_secret

PORT=3000
RATE_LIMIT_TTL=60
RATE_LIMIT_COUNT=20
```

### Running the App

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000/api`.
Swagger docs: `http://localhost:3000/docs`

### Folder Structure

```
src/
 ├─ auth/
 ├─ user/
 ├─ profile/
 ├─ packages/
 ├─ payments/
 ├─ wallet/
 ├─ flutterwave/
 ├─ notifications/
 ├─ analytics/
 └─ main.ts
```

### Payment Integrations

- Paystack (primary)
- Flutterwave (alternative)
- Supports deposits, full payments, and registration fees
- Webhook handling for payment verification

### Rate Limiting

- Configurable via `.env`
- Protects API endpoints from abuse

### Contributing

Please fork the repository and submit pull requests for any changes or features.

### License

MIT License

