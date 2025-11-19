import dotenv from 'dotenv';

// Charger les variables d'environnement depuis .env.orange
dotenv.config({ path: '.env.orange' });

// Configuration pour Orange Money API
export const orangeConfig = {
  username: process.env.ORANGE_USERNAME || '',
  password: process.env.ORANGE_PASSWORD || '',
  xAuthToken: process.env.ORANGE_X_AUTH_TOKEN || '',
  channelUserMsisdn: process.env.ORANGE_CHANNEL_USER_MSISDN || '',
  pin: process.env.ORANGE_PIN || '',
  customerKey: process.env.ORANGE_CUSTOMER_KEY || '',
  customerSecret: process.env.ORANGE_CUSTOMER_SECRET || '',
  clientId: process.env.ORANGE_CLIENT_ID || '',
  clientSecret: process.env.ORANGE_CLIENT_SECRET || '',
  tokenUrl: process.env.ORANGE_TOKEN_URL || '',
  refundUrl: process.env.ORANGE_REFUND_URL || '',
  statusUrl: process.env.ORANGE_STATUS_URL || '',
  webhookUrl: process.env.ORANGE_WEBHOOK_URL || '',
};