// lib/api/mtn/payment-mtn.ts
import axios, { AxiosError } from 'axios';
import { v4 as uuidv4 } from 'uuid';

import { Logger, createLogger, transports } from 'winston';
import { config } from './config';

// Configuration du logger
const logger = createLogger({
  level: 'info',
  transports: [new transports.Console()],
});

// Interface pour les réponses d'erreur
interface ErrorResponse {
  error: string;
  statusCode: number | null;
}

// Interface pour les réponses de succès de RequestToPay
interface RequestToPayResponse {
  statusCode: number;
  referenceId: string;
  externalId: string;
  message: string;
}

// Interface pour les détails de statut de paiement
interface PaymentStatusResponse {
  statusCode: number;
  referenceId: string;
  transactionStatus: string;
  transactionDetails: any;
  message: string;
}

// Interface pour les réponses de dépôt
interface DepositResponse {
  statusCode: number;
  referenceId: string;
  externalId: string;
  message: string;
}

// Interface pour les réponses de vérification de dépôt
interface DepositStatusResponse {
  statusCode: number;
  referenceId: string;
  transactionStatus: string;
  transactionDetails: any;
  message: string;
}

class MTNServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MTNServiceError';
  }
}

class RequestToPay {
  private apiUserId: string = config.collectionApiUserId;
  private apiKey: string = config.collectionApiKey;
  private subscriptionKey: string = config.collectionSubscriptionKey;
  private targetEnvironment: string = config.targetEnvironment;
  private callbackUrl: string = config.callbackUrl;

  async getMomoToken(): Promise<string | null> {
    const url = `${config.momoApiBaseUrl}/collection/token/`;
    const authStr = Buffer.from(`${this.apiUserId}:${this.apiKey}`).toString('base64');
    const headers = {
      'Ocp-Apim-Subscription-Key': this.subscriptionKey,
      'X-Target-Environment': this.targetEnvironment,
      Authorization: `Basic ${authStr}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    logger.info('[COLLECTION] Obtention du token MTN');
    logger.info(`URL: ${url}`);
    logger.info(`Headers: Ocp-Apim-Subscription-Key='${this.subscriptionKey.slice(0, 8)}...', X-Target-Environment='${this.targetEnvironment}'`);

    try {
      const response = await axios.post(url, {}, { headers });
      logger.info(`[COLLECTION] Réponse token - Status: ${response.status}`);

      if (response.status === 200) {
        logger.info('[COLLECTION] Token obtenu avec succès');
        return response.data.access_token;
      } else {
        logger.error(`[COLLECTION] Erreur token - Status: ${response.status}, Response: ${JSON.stringify(response.data)}`);
        return null;
      }
    } catch (error: any) {
      this.handleError(error, '[COLLECTION] Erreur lors de l\'obtention du token');
      return null;
    }
  }

  async execute(amount: number, partyId: string, externalId?: string): Promise<RequestToPayResponse | ErrorResponse> {
    // change amount to 10frs for test
    amount = 10;
    logger.info('=== REQUEST TO PAY EXECUTION ===');
    logger.info(`[PARAMS] Amount: ${amount} XAF, Party ID: ${partyId}, External ID: ${externalId}`);

    const amountInt = Math.floor(amount);
    logger.info(`[PARAMS] Montant converti en entier: ${amountInt}`);

    // Validation des paramètres
    if (!Number.isInteger(amountInt) || amountInt <= 0) {
      logger.error(`[VALIDATION] Montant invalide: ${amount}`);
      return { error: 'Montant invalide', statusCode: null };
    }

    if (!partyId || !partyId.startsWith('237') || partyId.length !== 12) {
      logger.error(`[VALIDATION] Numéro invalide: ${partyId}`);
      return { error: 'Numéro invalide - doit commencer par 237 et avoir 12 chiffres', statusCode: null };
    }

    const accessToken = await this.getMomoToken();
    if (!accessToken) {
      const errorMsg = 'Échec de l\'obtention du jeton d\'accès';
      logger.error(`[COLLECTION] ${errorMsg}`);
      return { error: errorMsg, statusCode: null };
    }

    const url = `${config.momoApiBaseUrl}/collection/v1_0/requesttopay`;
    const referenceId = uuidv4();
    const finalExternalId = externalId || uuidv4();

    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Ocp-Apim-Subscription-Key': this.subscriptionKey,
      'X-Target-Environment': this.targetEnvironment,
      'X-Reference-Id': referenceId,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    const payload = {
      amount: amountInt.toString(),
      currency: 'XAF',
      externalId: finalExternalId,
      payer: {
        partyIdType: 'MSISDN',
        partyId,
      },
      payerMessage: `Pay GlobalBush Travel ${amountInt} XAF`.slice(0, 30),
      payeeNote: 'Thank You'.slice(0, 20),
      callbackUrl: this.callbackUrl,
    };

    logger.info('[COLLECTION] Envoi requête MTN');
    logger.info(`URL: ${url}`);
    logger.info(`Reference ID: ${referenceId}`);
    logger.info(`External ID: ${finalExternalId}`);
    logger.info(`Payload détaillé - Amount: ${payload.amount}, Currency: ${payload.currency}, Payer: ${payload.payer.partyId}`);
    logger.info(`Messages - PayerMessage: '${payload.payerMessage}', PayeeNote: '${payload.payeeNote}'`);

    try {
      const response = await axios.post(url, payload, { headers });
      logger.info(`[COLLECTION] Réponse MTN - Status: ${response.status}`);

      if ([200, 202].includes(response.status)) {
        const successMsg = 'Requête acceptée pour traitement';
        logger.info(`[COLLECTION] ${successMsg}`);
        logger.info(`[COLLECTION] Référence générée: ${referenceId}`);
        return {
          statusCode: response.status,
          referenceId,
          externalId: finalExternalId,
          message: successMsg,
        };
      } else {
        const errorMsg = `Erreur MTN - Status: ${response.status}, Response: ${JSON.stringify(response.data)}`;
        logger.error(`[COLLECTION] ${errorMsg}`);
        return { error: JSON.stringify(response.data), statusCode: response.status };
      }
    } catch (error: any) {
      const errorMsg = this.handleError(error, '[COLLECTION] Erreur lors de l\'envoi de la requête');
      return { error: errorMsg, statusCode: null };
    }
  }

  async checkPaymentStatus(referenceId: string): Promise<PaymentStatusResponse | ErrorResponse> {
    logger.info('=== CHECK PAYMENT STATUS ===');
    logger.info(`[PARAMS] Reference ID: ${referenceId}`);

    if (!referenceId) {
      logger.error('[VALIDATION] Reference ID requis');
      return { error: 'Reference ID requis', statusCode: null };
    }

    const accessToken = await this.getMomoToken();
    if (!accessToken) {
      const errorMsg = 'Échec de l\'obtention du jeton d\'accès pour vérification';
      logger.error(`[COLLECTION] ${errorMsg}`);
      return { error: errorMsg, statusCode: null };
    }

    const url = `${config.momoApiBaseUrl}/collection/v1_0/requesttopay/${referenceId}`;
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Ocp-Apim-Subscription-Key': this.subscriptionKey,
      'X-Target-Environment': this.targetEnvironment,
      Accept: 'application/json',
    };

    logger.info('[COLLECTION] Vérification statut');
    logger.info(`URL: ${url}`);

    try {
      const response = await axios.get(url, { headers });
      logger.info(`[COLLECTION] Réponse statut - Status: ${response.status}`);

      if (response.status === 200) {
        const transactionData = response.data;
        const status = transactionData.status || 'UNKNOWN';
        logger.info(`[COLLECTION] Statut transaction: ${status}`);

        if (transactionData.reason) {
          logger.info(`[COLLECTION] Raison: ${transactionData.reason}`);
        }

        return {
          statusCode: response.status,
          referenceId,
          transactionStatus: status,
          transactionDetails: transactionData,
          message: 'Statut du paiement récupéré avec succès',
        };
      } else {
        const errorMsg = `Erreur vérification statut - Status: ${response.status}, Response: ${JSON.stringify(response.data)}`;
        logger.error(`[COLLECTION] ${errorMsg}`);
        return { error: errorMsg, statusCode: response.status };
      }
    } catch (error: any) {
      const errorMsg = this.handleError(error, '[COLLECTION] Erreur lors de la vérification du statut');
      return { error: errorMsg, statusCode: null };
    }
  }

  private handleError(error: AxiosError | Error, context: string): string {
    if (axios.isAxiosError(error)) {
      logger.error(`${context}: ${error.message}`);
      return `Exception réseau: ${error.message}`;
    }
    logger.error(`${context}: ${error.message}`);
    return `Erreur inattendue: ${error.message}`;
  }
}

class DepositServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DepositServiceError';
  }
}

class Deposit {
  private disbursementsSubkey: string = config.disbursementSubscriptionKey;
  private disbursementsApiuser: string = config.disbursementApiUserId;
  private apiKeyDisbursements: string = config.disbursementApiKey;
  private environmentMode: string = config.targetEnvironment;
  private accUrl: string = config.momoApiBaseUrl;
  private basicAuthorisationDisbursments: string;

  constructor() {
    logger.info('[DISBURSEMENT] Initialisation du service de dépôt');
    logger.info(`[DISBURSEMENT] API User: ${this.disbursementsApiuser.slice(0, 8)}...`);
    logger.info(`[DISBURSEMENT] Environment: ${this.environmentMode}`);

    this.basicAuthorisationDisbursments = 'Basic ' + Buffer.from(`${this.disbursementsApiuser}:${this.apiKeyDisbursements}`).toString('base64');

    logger.info('[DISBURSEMENT] Basic authorization générée');
  }

  async getDisbursementToken(): Promise<any> {
    const url = `${this.accUrl}/disbursement/token/`;

    logger.info('[DISBURSEMENT] Obtention du token');
    logger.info(`URL: ${url}`);

    const headers = {
      'Ocp-Apim-Subscription-Key': this.disbursementsSubkey,
      Authorization: this.basicAuthorisationDisbursments,
    };

    try {
      const response = await axios.post(url, {}, { headers });
      logger.info(`[DISBURSEMENT] Réponse token - Status: ${response.status}`);

      if (response.status === 200) {
        logger.info('[DISBURSEMENT] Token obtenu avec succès');
        return response.data;
      } else {
        logger.error(`[DISBURSEMENT] Erreur token - Status: ${response.status}, Response: ${JSON.stringify(response.data)}`);
        return { error: `Status ${response.status}: ${JSON.stringify(response.data)}` };
      }
    } catch (error: any) {
      this.handleError(error, '[DISBURSEMENT] Erreur lors de l\'obtention du token');
      return { error: error.message };
    }
  }

  async checkBalance(): Promise<any> {
    const url = `${this.accUrl}/disbursement/v1_0/account/balance`;
    logger.info('[DISBURSEMENT] Vérification du solde');
    logger.info(`URL: ${url}`);

    const tokenResponse = await this.getDisbursementToken();
    if ('error' in tokenResponse) {
      logger.error(`[DISBURSEMENT] Erreur token: ${tokenResponse.error}`);
      throw new DepositServiceError(`Failed to get access_token: ${tokenResponse.error}`);
    }

    const accessToken = tokenResponse.access_token;
    if (!accessToken) {
      const errorMsg = `Token invalide: ${JSON.stringify(tokenResponse)}`;
      logger.error(`[DISBURSEMENT] ${errorMsg}`);
      throw new DepositServiceError(errorMsg);
    }

    const headers = {
      'Ocp-Apim-Subscription-Key': this.disbursementsSubkey,
      Authorization: `Bearer ${accessToken}`,
      'X-Target-Environment': this.environmentMode,
    };

    try {
      const response = await axios.get(url, { headers });
      logger.info(`[DISBURSEMENT] Réponse solde - Status: ${response.status}`);

      if (response.status === 200) {
        logger.info(`[DISBURSEMENT] Solde récupéré: ${JSON.stringify(response.data)}`);
        return response.data;
      } else {
        const errorMsg = `Erreur solde - Status: ${response.status}, Response: ${JSON.stringify(response.data)}`;
        logger.error(`[DISBURSEMENT] ${errorMsg}`);
        throw new DepositServiceError(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = this.handleError(error, '[DISBURSEMENT] Erreur lors de la vérification du solde');
      throw new DepositServiceError(errorMsg);
    }
  }

  async execute(amount: number, payeeId: string, externalId?: string, payerMessage: string = 'Dépôt via GlobalBush Travel'): Promise<DepositResponse | ErrorResponse> {
    logger.info('=== DISBURSEMENT EXECUTION ===');
    logger.info(`[PARAMS] Amount: ${amount} XAF, Payee ID: ${payeeId}, External ID: ${externalId}`);

    const amountInt = Math.floor(amount);
    logger.info(`[PARAMS] Montant converti en entier: ${amountInt}`);

    if (!Number.isInteger(amountInt) || amountInt <= 0) {
      logger.error(`[VALIDATION] Montant invalide: ${amount}`);
      return { error: 'Montant invalide', statusCode: null };
    }

    if (!payeeId || !payeeId.startsWith('237') || payeeId.length !== 12) {
      logger.error(`[VALIDATION] Numéro bénéficiaire invalide: ${payeeId}`);
      return { error: 'Numéro bénéficiaire invalide - doit commencer par 237 et avoir 12 chiffres', statusCode: null };
    }

    const uuidgen = uuidv4();
    const url = `${this.accUrl}/disbursement/v1_0/transfer`;
    const finalExternalId = externalId || uuidv4();

    const payload = {
      amount: amountInt.toString(),
      currency: 'XAF',
      externalId: finalExternalId,
      payee: {
        partyIdType: 'MSISDN',
        partyId: payeeId,
      },
      payerMessage: payerMessage.slice(0, 30),
      payeeNote: 'Merci pour votre confiance'.slice(0, 20),
    };

    logger.info('[DISBURSEMENT] Envoi dépôt');
    logger.info(`URL: ${url}`);
    logger.info(`Reference ID: ${uuidgen}`);
    logger.info(`External ID: ${finalExternalId}`);
    logger.info(`Payload - Amount: ${payload.amount}, Payee: ${payload.payee.partyId}`);

    const tokenResponse = await this.getDisbursementToken();
    if ('error' in tokenResponse) {
      logger.error(`[DISBURSEMENT] Erreur token: ${tokenResponse.error}`);
      return { error: `Erreur token: ${tokenResponse.error}`, statusCode: null };
    }

    const accessToken = tokenResponse.access_token;
    if (!accessToken) {
      logger.error(`[DISBURSEMENT] Token d'accès invalide: ${JSON.stringify(tokenResponse)}`);
      return { error: 'Token d\'accès invalide', statusCode: null };
    }

    const headers = {
      'X-Reference-Id': uuidgen,
      'X-Target-Environment': this.environmentMode,
      'Ocp-Apim-Subscription-Key': this.disbursementsSubkey,
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response = await axios.post(url, payload, { headers });
      logger.info(`[DISBURSEMENT] Réponse dépôt - Status: ${response.status}`);

      if ([200, 202].includes(response.status)) {
        logger.info(`[DISBURSEMENT] Dépôt initié avec succès - Reference: ${uuidgen}`);
        return {
          statusCode: response.status,
          referenceId: uuidgen,
          externalId: finalExternalId,
          message: 'Dépôt initié avec succès',
        };
      } else {
        const errorMsg = `Erreur dépôt - Status: ${response.status}, Response: ${JSON.stringify(response.data)}`;
        logger.error(`[DISBURSEMENT] ${errorMsg}`);
        return { error: JSON.stringify(response.data), statusCode: response.status };
      }
    } catch (error: any) {
      const errorMsg = this.handleError(error, '[DISBURSEMENT] Erreur lors de l\'envoi du dépôt');
      return { error: errorMsg, statusCode: null };
    }
  }

  async verifyTransaction(transactionId: string): Promise<DepositStatusResponse | ErrorResponse> {
    logger.info('=== VERIFY DISBURSEMENT TRANSACTION ===');
    logger.info(`[PARAMS] Transaction ID: ${transactionId}`);

    if (!transactionId) {
      logger.error('[VALIDATION] Transaction ID requis');
      return { error: 'Transaction ID requis', statusCode: null };
    }

    const url = `${this.accUrl}/disbursement/v1_0/transfer/${transactionId}`;
    logger.info('[DISBURSEMENT] Vérification transaction');
    logger.info(`URL: ${url}`);

    const tokenResponse = await this.getDisbursementToken();
    if ('error' in tokenResponse) {
      logger.error(`[DISBURSEMENT] Erreur token: ${tokenResponse.error}`);
      return { error: `Erreur token: ${tokenResponse.error}`, statusCode: null };
    }

    const accessToken = tokenResponse.access_token;
    if (!accessToken) {
      logger.error(`[DISBURSEMENT] Token d'accès invalide: ${JSON.stringify(tokenResponse)}`);
      return { error: 'Token d\'accès invalide', statusCode: null };
    }

    const headers = {
      'X-Target-Environment': this.environmentMode,
      'Ocp-Apim-Subscription-Key': this.disbursementsSubkey,
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response = await axios.get(url, { headers });
      logger.info(`[DISBURSEMENT] Réponse vérification - Status: ${response.status}`);

      if (response.status === 200) {
        const returnedData = response.data;
        const status = returnedData.status || 'UNKNOWN';
        logger.info(`[DISBURSEMENT] Statut transaction: ${status}`);

        return {
          statusCode: response.status,
          referenceId: transactionId,
          transactionStatus: status,
          transactionDetails: returnedData,
          message: 'Statut de la transaction récupéré avec succès',
        };
      } else {
        const errorMsg = `Erreur vérification - Status: ${response.status}, Response: ${JSON.stringify(response.data)}`;
        logger.error(`[DISBURSEMENT] ${errorMsg}`);
        return { error: JSON.stringify(response.data), statusCode: response.status };
      }
    } catch (error: any) {
      const errorMsg = this.handleError(error, '[DISBURSEMENT] Erreur lors de la vérification de la transaction');
      return { error: errorMsg, statusCode: null };
    }
  }

  private handleError(error: AxiosError | Error, context: string): string {
    if (axios.isAxiosError(error)) {
      logger.error(`${context}: ${error.message}`);
      return `Exception réseau: ${error.message}`;
    }
    logger.error(`${context}: ${error.message}`);
    return `Erreur inattendue: ${error.message}`;
  }
}

// Exemple d'utilisation
async function main() {
  // Test RequestToPay
  console.log('=== TEST REQUEST TO PAY ===');
  const rtp = new RequestToPay();
  try {
    const result = await rtp.execute(50, '237671090784');
    console.log('Résultat:', result);

    if ('referenceId' in result) {
      console.log('\n=== TEST CHECK STATUS (BOUCLE DE VÉRIFICATION) ===');
      console.log(`Référence à vérifier: ${result.referenceId}`);
      console.log('Vérification du statut pendant 1 minute (toutes les 5 secondes)...');

      const maxAttempts = 12;
      let successful = false;

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        console.log(`\n--- Tentative ${attempt}/${maxAttempts} ---`);
        console.log('Vérification en cours...');

        const status = await rtp.checkPaymentStatus(result.referenceId);
        console.log('Statut reçu:', status);

        if ('transactionStatus' in status) {
          console.log(`Statut de la transaction: ${status.transactionStatus}`);

          if (status.transactionStatus === 'SUCCESSFUL') {
            console.log('✅ PAIEMENT RÉUSSI !');
            console.log('🎉 Le paiement a été validé avec succès');
            successful = true;
            break;
          } else if (status.transactionStatus === 'FAILED') {
            console.log('❌ PAIEMENT ÉCHOUÉ');
            console.log('Le paiement a été rejeté');
            if (status.transactionDetails?.reason) {
              console.log(`Raison: ${status.transactionDetails.reason}`);
            }
            break;
          } else if (status.transactionStatus === 'PENDING') {
            console.log('⏳ Paiement en attente de confirmation...');
            if (attempt < maxAttempts) {
              console.log('Attente de 5 secondes avant la prochaine vérification...');
              await new Promise(resolve => setTimeout(resolve, 5000));
            }
          } else {
            console.log(`Statut inconnu: ${status.transactionStatus}`);
            if (attempt < maxAttempts) {
              console.log('Attente de 5 secondes avant la prochaine vérification...');
              await new Promise(resolve => setTimeout(resolve, 5000));
            }
          }
        } else {
          console.log('❌ Erreur lors de la vérification du statut');
          console.log(`Erreur: ${status.error}`);
          if (attempt < maxAttempts) {
            console.log('Attente de 5 secondes avant la prochaine vérification...');
            await new Promise(resolve => setTimeout(resolve, 5000));
          }
        }
      }

      if (!successful) {
        console.log('\n⏰ DÉLAI DÉPASSÉ');
        console.log('Le paiement n\'a pas été confirmé dans le délai imparti (1 minute)');
        if (status && typeof status === 'object' && 'transactionStatus' in status) {
          const typedStatus = status as { transactionStatus: string };
          console.log('Statut final:', typedStatus.transactionStatus);
        } else {
          console.log('Statut final:', 'INCONNU');
        }
      }
    }
  } catch (error: any) {
    console.error('Erreur RequestToPay:', error.message);
  }

  // Test Deposit
  console.log('\n=== TEST DEPOSIT ===');
  const deposit = new Deposit();

  try {
    console.log('Vérification du solde...');
    const balance = await deposit.checkBalance();
    console.log('Solde:', balance);
  } catch (error: any) {
    console.error('Erreur solde:', error.message);
  }

  try {
    console.log('\nEnvoi d\'un dépôt de test...');
    const depositResult = await deposit.execute(50, '237671090784');
    console.log('Résultat dépôt:', depositResult);

    if ('referenceId' in depositResult) {
      console.log('\n=== VÉRIFICATION STATUT DÉPÔT ===');
      console.log('Attente de 5 secondes avant vérification...');
      await new Promise(resolve => setTimeout(resolve, 5000));

      const depositStatus = await deposit.verifyTransaction(depositResult.referenceId);
      console.log('Statut dépôt:', depositStatus);
    }
  } catch (error: any) {
    console.error('Erreur dépôt:', error.message);
  }
}

if (require.main === module) {
  main();
}

export { RequestToPay, Deposit, MTNServiceError, DepositServiceError };

