// utils/momoValidation.ts
export const PROVIDER_PREFIXES = {
  mtn: [
    '650', '651', '652', '653', '654', 
    '670', '671', '672', '673', '674', '675', '676', '677', '678', '679',
    '680', '681', '682', '683', '684'
  ],
  orange: [
    '640', '641', '642', '643', '644', '645', '646', '647', '648', '649',
    '655', '656', '657', '658', '659',
    '690', '691', '692', '693', '694', '695', '696', '697', '698', '699',
    '685', '686', '687', '688', '689'
  ]
};

export const validateMomoNumber = (number: string, provider: 'mtn' | 'orange' | ''): string => {
  const cleaned = number.replace(/\s+/g, '').replace(/^\+?237/, '');
  
  if (!cleaned) return 'Mobile money number is required';
  
  // Check if it's a valid Cameroon number length
  if (!/^\d{9}$/.test(cleaned)) {
    return 'Mobile number must be 9 digits';
  }
  
  // Provider-specific validation
  if (provider) {
    const isValidPrefix = PROVIDER_PREFIXES[provider].some(prefix => 
      cleaned.startsWith(prefix)
    );
    
    if (!isValidPrefix) {
      return `Invalid ${provider.toUpperCase()} number. Valid prefixes: ${PROVIDER_PREFIXES[provider].slice(0, 5).join(', ')}...`;
    }
  }
  
  return '';
};

export const formatMomoNumber = (number: string): string => {
  const cleaned = number.replace(/\s+/g, '').replace(/^\+?237/, '');
  
  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
  return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)}`;
};