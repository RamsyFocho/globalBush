  
// Shared payload
export const traveloproPayload = {
  user_id: process.env.TRAVELPRO_API_USERID || '',
  user_password: process.env.TRAVELPRO_API_PASSWORD || '',
  access: process.env.TRAVELPRO_API_ENVIRONMENT || '',
  ip_address: process.env.TRAVELPRO_API_IPADDRESS || '',
}
