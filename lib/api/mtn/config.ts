// lib/api/mtn/config.ts
// Configuration pour MTN MoMo API
const mtncallbackUrl= process.env.MTN_CALLBACK_URL;
export const config = {
  collectionApiUserId: '8f8caf6e-a30b-4196-982a-2aa2efbacb4a',
  collectionApiKey: '43a2f7833f9342b6a68d9484c39e3801',
  collectionSubscriptionKey: '9e4af70e23124435a3471ead29c36ad2',
  targetEnvironment: 'mtncameroon',
  momoApiBaseUrl: 'https://proxy.momoapi.mtn.com',
  // callbackUrl: 'https://www.globalbushtravel.com/callback',
  callbackUrl: mtncallbackUrl,

  disbursementApiUserId: '65ab4ea4-3f0a-4e76-a188-fbf917cee175',
  disbursementApiKey: 'ca5638c9a21e46cf96572026181ece20',

  disbursementSubscriptionKey: 'a5611553455d46d8aecdbc5dc4d46c12',
};