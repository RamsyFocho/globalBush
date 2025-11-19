import axios from 'axios';
import https from 'https';
import { createLogger, format, transports, Logger } from 'winston';
import { orangeConfig } from './orangeConfig';

const { combine, timestamp, printf } = format;

const logFormatter = printf((info) => {
  // info may contain custom properties like client_ip
  const clientIp = (info as any).client_ip ?? 'N/A';
  // include timestamp, level and message; if meta object present include JSON
  const meta = { ...(info as any).meta };
  const metaStr = meta && Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
  return `${info.timestamp} ${info.level}: ${info.message} - ClientIP: ${clientIp}${metaStr}`;
});

const logger: Logger = createLogger({
  level: 'info',
  format: combine(timestamp(), logFormatter),
  transports: [
    new transports.Console(),
    new transports.File({
      filename: 'logs/orange_api.log',
      maxsize: 10_000_000,
      maxFiles: 5,
    }),
  ],
});

// --- Interfaces ---
interface ErrorResponse {
  error: string;
  statusCode: number | null;
}

interface TokenResponse {
  access_token: string;
  expires_in: number;
}

interface PaymentInitResponse {
  payToken: string;
}

interface PaymentRequestResponse {
  [key: string]: any;
}

interface PaymentStatusResponse {
  [key: string]: any;
}

interface RefundResponse {
  [key: string]: any;
}

interface RefundStatusResponse {
  [key: string]: any;
}

// --- OrangeMoneyAPI: basic payment flow (init, pay, status) ---
class OrangeMoneyAPI {
  private baseUrl = 'https://api-s1.orange.cm';
  private username = orangeConfig.username;
  private password = orangeConfig.password;
  private xAuthToken = orangeConfig.xAuthToken;
  private channelUserMsisdn = orangeConfig.channelUserMsisdn;
  private pin = orangeConfig.pin;
  private accessToken: string | null = null;
  private tokenExpiry = 0; // epoch seconds

  constructor() {
    logger.info('OrangeMoneyAPI initialized', { client_ip: 'N/A' });
  }

  private isTokenValid(): boolean {
    const nowSec = Date.now() / 1000;
    const isValid = this.accessToken !== null && nowSec < this.tokenExpiry;
    logger.info(`Token valid: ${isValid}`, { client_ip: 'N/A' });
    return isValid;
  }

  async getAccessToken(): Promise<string | null> {
    const url = `${this.baseUrl}/token`;
    const authStr = Buffer.from(`${this.username}:${this.password}`).toString('base64');
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${authStr}`,
    };
    const data = new URLSearchParams({ grant_type: 'client_credentials' }).toString();

    try {
      logger.info(`POST ${url} headers=${JSON.stringify(headers)} data=${data}`, { client_ip: 'N/A' });
      const response = await axios.post<TokenResponse>(url, data, {
        headers,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Response status: ${response.status}`, { client_ip: 'N/A' });
      logger.info(`Response body: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });

      if (response.status === 200 && response.data && response.data.access_token) {
        this.accessToken = response.data.access_token;
        // expiry minus a small buffer (60s)
        this.tokenExpiry = Date.now() / 1000 + (response.data.expires_in - 60);
        logger.info(`Access token retrieved: ${this.accessToken}`, { client_ip: 'N/A' });
        return this.accessToken;
      }

      throw new Error('Token request failed: unexpected response');
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Exception: ${errorMsg}`, { client_ip: 'N/A' });
      throw new Error(`Erreur récupération token : ${errorMsg}`);
    }
  }

  async initPayment(
    amount: number,
    subscriberMsisdn: string,
    orderId: string,
    description: string,
    notifUrl: string,
  ): Promise<string | null> {
    if (!this.isTokenValid()) {
      await this.getAccessToken();
      if (!this.accessToken) {
        logger.error('No access token available', { client_ip: 'N/A' });
        return null;
      }
    }

    const url = `${this.baseUrl}/omcoreapis/1.0.2/mp/init`;
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.accessToken}`,
      'X-AUTH-TOKEN': this.xAuthToken,
    };

    const payload = {
      amount,
      currency: 'XAF',
      description,
      externalId: orderId,
      payer: {
        partyIdType: 'MSISDN',
        partyId: subscriberMsisdn,
      },
      payee: {
        partyIdType: 'MSISDN',
        partyId: this.channelUserMsisdn,
      },
      notif_url: notifUrl,
    };

    try {
      logger.info(`POST ${url} headers=${JSON.stringify(headers)} payload=${JSON.stringify(payload)}`, {
        client_ip: 'N/A',
      });

      const response = await axios.post<{ data: PaymentInitResponse }>(url, payload, {
        headers,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Response status: ${response.status}`, { client_ip: 'N/A' });
      logger.info(`Response body: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });

      if (response.status === 200 && response.data?.data?.payToken) {
        logger.info(`Payment initialized, payToken: ${response.data.data.payToken}`, { client_ip: 'N/A' });
        return response.data.data.payToken;
      }

      throw new Error('Payment initialization failed: unexpected response');
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Exception: ${errorMsg}`, { client_ip: 'N/A' });
      throw new Error(`Erreur initialisation paiement : ${errorMsg}`);
    }
  }

  async requestPayment(
    payToken: string,
    amount: number,
    subscriberMsisdn: string,
    orderId: string,
    description: string,
    notifUrl: string,
  ): Promise<PaymentRequestResponse | null> {
    if (!this.isTokenValid()) {
      await this.getAccessToken();
      if (!this.accessToken) {
        logger.error('No access token available', { client_ip: 'N/A' });
        return null;
      }
    }

    const url = `${this.baseUrl}/omcoreapis/1.0.2/mp/pay`;
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.accessToken}`,
      'X-AUTH-TOKEN': this.xAuthToken,
    };

    const payload = {
      notifUrl,
      channelUserMsisdn: this.channelUserMsisdn,
      amount: amount.toString(),
      subscriberMsisdn,
      pin: this.pin,
      orderId,
      description,
      payToken,
    };

    try {
      logger.info(`POST ${url} headers=${JSON.stringify(headers)} payload=${JSON.stringify(payload)}`, {
        client_ip: 'N/A',
      });

      const response = await axios.post<{ data: PaymentRequestResponse }>(url, payload, {
        headers,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Response status: ${response.status}`, { client_ip: 'N/A' });
      logger.info(`Response body: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });

      if (response.status === 200 && response.data?.data) {
        logger.info(`Payment request successful: ${JSON.stringify(response.data.data)}`, { client_ip: 'N/A' });
        return response.data.data;
      }

      throw new Error('Payment request failed: unexpected response');
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Exception: ${errorMsg}`, { client_ip: 'N/A' });
      throw new Error(`Erreur requête paiement : ${errorMsg}`);
    }
  }

  async checkPaymentStatus(payToken: string): Promise<PaymentStatusResponse | null> {
    if (!payToken) {
      logger.error('payToken manquant', { client_ip: 'N/A' });
      throw new Error('payToken manquant');
    }
    if (!this.isTokenValid()) {
      await this.getAccessToken();
      if (!this.accessToken) {
        logger.error('No access token available', { client_ip: 'N/A' });
        return null;
      }
    }

    const url = `${this.baseUrl}/omcoreapis/1.0.2/mp/paymentstatus/${payToken}`;
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.accessToken}`,
      'X-AUTH-TOKEN': this.xAuthToken,
    };

    try {
      logger.info(`GET ${url} headers=${JSON.stringify(headers)}`, { client_ip: 'N/A' });

      const response = await axios.get<{ data: PaymentStatusResponse }>(url, {
        headers,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Response status: ${response.status}`, { client_ip: 'N/A' });
      logger.info(`Response body: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });

      if (response.status === 200 && response.data?.data) {
        logger.info(`Payment status: ${JSON.stringify(response.data.data)}`, { client_ip: 'N/A' });
        return response.data.data;
      }

      throw new Error('Payment status check failed: unexpected response');
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Exception: ${errorMsg}`, { client_ip: 'N/A' });
      throw new Error(`Erreur vérification statut : ${errorMsg}`);
    }
  }
}

// --- OrangeMoneyTransaction: refund/deposit operations (uses a different token endpoint) ---
class OrangeMoneyTransaction {
  private customerKey = orangeConfig.customerKey;
  private customerSecret = orangeConfig.customerSecret;
  private clientId = orangeConfig.clientId;
  private clientSecret = orangeConfig.clientSecret;
  private tokenUrl = orangeConfig.tokenUrl;
  private refundUrl = orangeConfig.refundUrl;
  private channelUserMsisdn = orangeConfig.channelUserMsisdn;
  private accessToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor() {
    logger.info('OrangeMoneyTransaction initialized', { client_ip: 'N/A' });
  }

  async getAccessToken(): Promise<[string | null, string | null]> {
    const credentials = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${credentials}`,
    };
    const data = new URLSearchParams({ grant_type: 'client_credentials' }).toString();

    try {
      logger.info(`Requesting access token: POST ${this.tokenUrl}`, { client_ip: 'N/A' });

      const response = await axios.post<TokenResponse>(this.tokenUrl, data, {
        headers,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Response status: ${response.status}`, { client_ip: 'N/A' });
      logger.info(`Response body: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });

      if (response.status === 200 && response.data?.access_token) {
        this.accessToken = response.data.access_token;
        this.tokenExpiry = new Date(Date.now() + (response.data.expires_in - 30) * 1000);
        logger.info(`Access token retrieved: ${this.accessToken}`, { client_ip: 'N/A' });
        return [this.accessToken, null];
      }

      throw new Error('Token request failed: unexpected response');
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Erreur lors de la récupération du token: ${errorMsg}`, { client_ip: 'N/A' });
      return [null, `Erreur lors de la récupération du token: ${errorMsg}`];
    }
  }

  isTokenValid(): boolean {
    const valid = this.accessToken !== null && this.tokenExpiry !== null && new Date() < this.tokenExpiry!;
    logger.info(`Token valid: ${valid}`, { client_ip: 'N/A' });
    return valid;
  }

  validateParameters(params: { [key: string]: any }): string | null {
    const requiredParams = [
      'customerkey',
      'customersecret',
      'channelUserMsisdn',
      'pin',
      'webhook',
      'amount',
      'final_customer_phone',
      'final_customer_name',
      'refund_method',
      'maximum_retries',
    ];

    for (const param of requiredParams) {
      if (!(param in params) || params[param] === undefined || params[param] === null || params[param] === '') {
        logger.error(`Erreur: Le paramètre '${param}' est requis.`, { client_ip: 'N/A' });
        return `Erreur: Le paramètre '${param}' est requis.`;
      }
    }

    if (params.refund_method !== 'OrangeMoney') {
      logger.error("Erreur: refund_method doit être 'OrangeMoney'.", { client_ip: 'N/A' });
      return "Erreur: refund_method doit être 'OrangeMoney'.";
    }

    if (params.fees_included && !['Yes', 'No'].includes(params.fees_included)) {
      logger.error("Erreur: fees_included doit être 'Yes' ou 'No'.", { client_ip: 'N/A' });
      return "Erreur: fees_included doit être 'Yes' ou 'No'.";
    }

    if (!/^\d+$/.test(String(params.maximum_retries))) {
      logger.error('Erreur: maximum_retries doit être un entier.', { client_ip: 'N/A' });
      return 'Erreur: maximum_retries doit être un entier.';
    }

    const retries = parseInt(String(params.maximum_retries), 10);
    if (retries < 1 || retries > 60) {
      logger.error('Erreur: maximum_retries doit être entre 1 et 60.', { client_ip: 'N/A' });
      return 'Erreur: maximum_retries doit être entre 1 et 60.';
    }

    if (!/^\d+$/.test(String(params.amount))) {
      logger.error('Erreur: amount doit être un entier (pas de virgules).', { client_ip: 'N/A' });
      return 'Erreur: amount doit être un entier (pas de virgules).';
    }

    if (!/^\d+$/.test(String(params.final_customer_phone))) {
      logger.error('Erreur: final_customer_phone doit contenir uniquement des chiffres.', { client_ip: 'N/A' });
      return 'Erreur: final_customer_phone doit contenir uniquement des chiffres.';
    }

    logger.info('Parameters validated successfully', { client_ip: 'N/A' });
    return null;
  }

  async refundOrDeposit(amount: string, finalCustomerPhone: string): Promise<[RefundResponse | null, string | null]> {
    const refundParams = {
      customerkey: this.customerKey,
      customersecret: this.customerSecret,
      channelUserMsisdn: this.channelUserMsisdn,
      pin: this.pin ?? '9150',
      webhook: (orangeConfig as any).webhookUrl,
      amount,
      final_customer_phone: finalCustomerPhone,
      final_customer_name: 'GlobalBush Travel',
      refund_method: 'OrangeMoney',
      fees_included: 'No',
      maximum_retries: '9',
    };

    const validationError = this.validateParameters(refundParams);
    if (validationError) {
      logger.error(`Validation error: ${validationError}`, { client_ip: 'N/A' });
      return [null, validationError];
    }

    if (!this.isTokenValid()) {
      const [token, tokenError] = await this.getAccessToken();
      if (tokenError) {
        logger.error(`Token retrieval failed: ${tokenError}`, { client_ip: 'N/A' });
        return [null, tokenError];
      }
    }

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.accessToken}`,
    };

    try {
      logger.info(`POST ${this.refundUrl} headers=${JSON.stringify(headers)} json=${JSON.stringify(refundParams)}`, {
        client_ip: 'N/A',
      });

      const response = await axios.post<RefundResponse>(this.refundUrl, refundParams, {
        headers,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Refund/Deposit successful: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });
      return [response.data, null];
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Erreur lors de la requête: ${errorMsg}`, { client_ip: 'N/A' });
      return [null, `Erreur lors de la requête: ${errorMsg}`];
    }
  }
}

// --- OrangeMoneyStatusChecker: check status for refund/deposit transactions ---
class OrangeMoneyStatusChecker {
  private customerKey = orangeConfig.customerKey;
  private customerSecret = orangeConfig.customerSecret;
  private clientId = orangeConfig.clientId;
  private clientSecret = orangeConfig.clientSecret;
  private tokenUrl = orangeConfig.tokenUrl;
  private statusUrl = orangeConfig.statusUrl;
  private accessToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor() {
    logger.info('OrangeMoneyStatusChecker initialized', { client_ip: 'N/A' });
  }

  async getAccessToken(): Promise<[string | null, string | null]> {
    const credentials = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${credentials}`,
    };
    const data = new URLSearchParams({ grant_type: 'client_credentials' }).toString();

    try {
      logger.info(`Requesting access token: POST ${this.tokenUrl}`, { client_ip: 'N/A' });

      const response = await axios.post<TokenResponse>(this.tokenUrl, data, {
        headers,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Response status: ${response.status}`, { client_ip: 'N/A' });
      logger.info(`Response body: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });

      if (response.status === 200 && response.data?.access_token) {
        this.accessToken = response.data.access_token;
        this.tokenExpiry = new Date(Date.now() + (response.data.expires_in - 30) * 1000);
        logger.info(`Access token retrieved: ${this.accessToken}`, { client_ip: 'N/A' });
        return [this.accessToken, null];
      }

      throw new Error('Token request failed: unexpected response');
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Erreur lors de la récupération du token: ${errorMsg}`, { client_ip: 'N/A' });
      return [null, `Erreur lors de la récupération du token: ${errorMsg}`];
    }
  }

  isTokenValid(): boolean {
    const valid = this.accessToken !== null && this.tokenExpiry !== null && new Date() < this.tokenExpiry!;
    logger.info(`Token valid: ${valid}`, { client_ip: 'N/A' });
    return valid;
  }

  async checkTransactionStatus(messageId: string): Promise<[RefundStatusResponse | null, string | null]> {
    if (!this.customerKey || !this.customerSecret) {
      logger.error('Erreur: customer_key et customer_secret sont requis.', { client_ip: 'N/A' });
      return [null, 'Erreur: customer_key et customer_secret sont requis.'];
    }

    if (!this.isTokenValid()) {
      const [token, tokenError] = await this.getAccessToken();
      if (tokenError) {
        logger.error(`Token retrieval failed: ${tokenError}`, { client_ip: 'N/A' });
        return [null, tokenError];
      }
    }

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.accessToken}`,
    };

    const params = {
      customerkey: this.customerKey,
      customersecret: this.customerSecret,
    };

    const url = `${this.statusUrl}/${messageId}`;

    try {
      logger.info(`GET ${url} headers=${JSON.stringify(headers)} params=${JSON.stringify(params)}`, {
        client_ip: 'N/A',
      });

      const response = await axios.get<RefundStatusResponse>(url, {
        headers,
        params,
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });

      logger.info(`Transaction status retrieved: ${JSON.stringify(response.data)}`, { client_ip: 'N/A' });
      return [response.data, null];
    } catch (err: unknown) {
      const errorMsg = axios.isAxiosError(err)
        ? (err.response?.data ? JSON.stringify(err.response.data) : err.message)
        : (err instanceof Error ? err.message : 'Unknown error');
      logger.error(`Erreur lors de la vérification du statut: ${errorMsg}`, { client_ip: 'N/A' });
      return [null, `Erreur lors de la vérification du statut: ${errorMsg}`];
    }
  }
}

export { OrangeMoneyAPI, OrangeMoneyTransaction, OrangeMoneyStatusChecker };
