// components/MomoPaymentModal.tsx
/**
 * Here's the payload which would be returned from the onSubmit function
 * @param { paymentProvider: 'mtn', momoNumber: '237677123456' }
 */
'use client';

import { useState, useEffect } from 'react';
import { validateMomoNumber, formatMomoNumber, PROVIDER_PREFIXES } from "@/lib/utils/momovalidation";

interface MomoFormData {
  paymentProvider: 'mtn' | 'orange' | '';
  momoNumber: string;
  customerName: string;
  customerEmail: string;
}

interface MomoPaymentModalProps {
  price: number;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { 
    paymentProvider: 'mtn' | 'orange'; 
    momoNumber: string;
    customerName: string;
    customerEmail: string;
    amount: number;
  }) => void;
  customerName?: string;
  customerEmail?: string;
}

interface PaymentError {
  message: string;
  field?: string;
}

// SVG Logos for providers
const ProviderLogos = {
  mtn: (
    <svg viewBox="0 0 100 40" className="w-12 h-8">
      <rect width="100" height="40" fill="#FFCC00" rx="8" />
      <text x="50" y="25" textAnchor="middle" fill="#000" fontSize="16" fontWeight="bold">MTN</text>
    </svg>
  ),
  orange: (
    <svg viewBox="0 0 100 40" className="w-12 h-8">
      <rect width="100" height="40" fill="#FF6600" rx="8" />
      <text x="50" y="25" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="bold">ORANGE</text>
    </svg>
  )
};

// Round price to next whole number (ceiling)
const roundPrice = (price: number): number => {
  return Math.ceil(price);
};

export default function MomoPaymentModal({ 
  price, 
  isOpen, 
  onClose, 
  onSubmit, 
  customerName = '', 
  customerEmail = '' 
}: MomoPaymentModalProps) {
  const roundedPrice = roundPrice(price);
  
  const [formData, setFormData] = useState<MomoFormData>({
    paymentProvider: '',
    momoNumber: '',
    customerName: customerName,
    customerEmail: customerEmail
  });
  const [errors, setErrors] = useState<Partial<MomoFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState<string>('');

  // Update form data when props change
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      customerName: customerName,
      customerEmail: customerEmail
    }));
  }, [customerName, customerEmail]);

  const handleInputChange = (field: keyof MomoFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear errors when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }

    // Clear payment error when any field changes
    if (paymentError) {
      setPaymentError('');
    }

    // Clear momo number error when provider changes
    if (field === 'paymentProvider' && errors.momoNumber) {
      setErrors(prev => ({
        ...prev,
        momoNumber: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<MomoFormData> = {};

    // Validate provider
    if (!formData.paymentProvider) {
      newErrors.paymentProvider = 'Please select a payment provider';
    }

    // Validate momo number
    const momoError = validateMomoNumber(formData.momoNumber, formData.paymentProvider);
    if (momoError) {
      newErrors.momoNumber = momoError;
    }

    // Validate customer name
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    } else if (formData.customerName.trim().length < 2) {
      newErrors.customerName = 'Name must be at least 2 characters';
    }

    // Validate email
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError('');
    
    if (!validateForm()) {
      return;
    }

    // Format the final momo number with country code
    const cleanedMomoNumber = formData.momoNumber.replace(/\s+/g, '');
    const finalMomoNumber = `237${cleanedMomoNumber}`;

    const paymentData = {
      paymentProvider: formData.paymentProvider as 'mtn' | 'orange',
      momoNumber: finalMomoNumber,
      customerName: formData.customerName.trim(),
      customerEmail: formData.customerEmail.trim(),
      amount: roundedPrice // Use rounded price
    };

    // Submit data to parent component for payment processing
    onSubmit(paymentData);
    
    // Reset form (but keep customer info if provided via props)
    setFormData({ 
      paymentProvider: '', 
      momoNumber: '', 
      customerName: customerName, // Preserve prop values
      customerEmail: customerEmail // Preserve prop values
    });
    setErrors({});
  };

  const handleMomoNumberChange = (value: string) => {
    // Only allow numbers and format as user types
    const numbersOnly = value.replace(/[^\d]/g, '');
    const formatted = formatMomoNumber(numbersOnly);
    handleInputChange('momoNumber', formatted);
  };

  const getProviderExamples = (provider: 'mtn' | 'orange') => {
    const examples = PROVIDER_PREFIXES[provider].slice(0, 3);
    return examples.map(prefix => `${prefix} XXX XXX`).join(', ');
  };

  const formatPrice = (amount: number): string => {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF'
    }).format(amount);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Mobile Money Payment
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-lg font-bold text-orange-600">
                {formatPrice(roundedPrice)}
              </p>
              {roundedPrice !== price && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(price)}
                </span>
              )}
            </div>
            {roundedPrice !== price && (
              <p className="text-xs text-gray-500 mt-1">
                Price rounded up to nearest whole number
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Customer Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Customer Information</h3>
            
            {/* Customer Name */}
            <div>
              <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="customerName"
                value={formData.customerName}
                onChange={(e) => handleInputChange('customerName', e.target.value)}
                placeholder="Enter your full name"
                className={`block w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
                  errors.customerName ? 'border-red-500' : 'border-gray-300'
                }`}
                disabled
              />
              {errors.customerName && (
                <p className="mt-2 text-sm text-red-600">{errors.customerName}</p>
              )}
            </div>

            {/* Customer Email */}
            <div>
              <label htmlFor="customerEmail" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="customerEmail"
                value={formData.customerEmail}
                onChange={(e) => handleInputChange('customerEmail', e.target.value)}
                placeholder="your.email@example.com"
                className={`block w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
                  errors.customerEmail ? 'border-red-500' : 'border-gray-300'
                }`}
                // disabled={isSubmitting}
                disabled
              />
              {errors.customerEmail && (
                <p className="mt-2 text-sm text-red-600">{errors.customerEmail}</p>
              )}
            </div>
          </div>

          {/* Payment Information */}
          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-medium text-gray-900">Payment Details</h3>

            {/* Provider Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Provider *
              </label>
              <div className="grid grid-cols-2 gap-4">
                {/* MTN Option */}
                <label className={`relative flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.paymentProvider === 'mtn' 
                    ? 'border-orange-500 bg-orange-50' 
                    : 'border-gray-200 hover:border-gray-300'
                } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <input
                    type="radio"
                    name="paymentProvider"
                    value="mtn"
                    checked={formData.paymentProvider === 'mtn'}
                    onChange={(e) => handleInputChange('paymentProvider', e.target.value)}
                    className="sr-only"
                    disabled={isSubmitting}
                  />
                  <div className="mb-3">
                    {ProviderLogos.mtn}
                  </div>
                  <span className="text-sm font-medium text-center">MTN Mobile Money</span>
                  {formData.paymentProvider === 'mtn' && (
                    <div className="absolute top-2 right-2">
                      <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  )}
                </label>

                {/* Orange Option */}
                <label className={`relative flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.paymentProvider === 'orange' 
                    ? 'border-orange-500 bg-orange-50' 
                    : 'border-gray-200 hover:border-gray-300'
                } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <input
                    type="radio"
                    name="paymentProvider"
                    value="orange"
                    checked={formData.paymentProvider === 'orange'}
                    onChange={(e) => handleInputChange('paymentProvider', e.target.value)}
                    className="sr-only"
                    disabled={isSubmitting}
                  />
                  <div className="mb-3">
                    {ProviderLogos.orange}
                  </div>
                  <span className="text-sm font-medium text-center">Orange Money</span>
                  {formData.paymentProvider === 'orange' && (
                    <div className="absolute top-2 right-2">
                      <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  )}
                </label>
              </div>
              {errors.paymentProvider && (
                <p className="mt-2 text-sm text-red-600">{errors.paymentProvider}</p>
              )}
            </div>

            {/* Mobile Money Number */}
            <div>
              <label htmlFor="momoNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Money Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500">+237</span>
                </div>
                <input
                  type="text"
                  id="momoNumber"
                  value={formData.momoNumber}
                  onChange={(e) => handleMomoNumberChange(e.target.value)}
                  placeholder={formData.paymentProvider ? 
                    `e.g., ${getProviderExamples(formData.paymentProvider)}` : 
                    "6XX XXX XXX"
                  }
                  className={`block w-full pl-14 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
                    errors.momoNumber ? 'border-red-500' : 'border-gray-300'
                  } ${isSubmitting ? 'bg-gray-100' : ''}`}
                  maxLength={11} // 9 digits + 2 spaces
                  disabled={isSubmitting}
                />
              </div>
              {errors.momoNumber && (
                <p className="mt-2 text-sm text-red-600">{errors.momoNumber}</p>
              )}
              <div className="mt-2 text-xs text-gray-500 space-y-1">
                <p>• Country code +237 will be automatically added</p>
                {formData.paymentProvider && (
                  <p>• Valid {formData.paymentProvider.toUpperCase()} prefixes: {
                    PROVIDER_PREFIXES[formData.paymentProvider].slice(0, 5).join(', ')
                  }...</p>
                )}
              </div>
            </div>
          </div>

          {/* Preview of what will be submitted */}
          {formData.momoNumber && formData.paymentProvider && !errors.momoNumber && (
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 font-medium">Payment Summary:</p>
              <p className="text-sm text-blue-600 mt-1">
                Amount: <strong>{formatPrice(roundedPrice)}</strong>
                {roundedPrice !== price && (
                  <span className="text-xs text-gray-500 ml-1 line-through">
                    was {formatPrice(price)}
                  </span>
                )}
              </p>
              <p className="text-sm text-blue-600">
                Provider: <strong>{formData.paymentProvider.toUpperCase()}</strong>
              </p>
              <p className="text-sm text-blue-600">
                Number: <strong>+237{formData.momoNumber.replace(/\s+/g, '')}</strong>
              </p>
            </div>
          )}

          {/* Payment Error */}
          {paymentError && (
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <p className="text-sm text-red-800 font-medium">Payment Error:</p>
              <p className="text-sm text-red-600 mt-1">{paymentError}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                `Pay ${formatPrice(roundedPrice)}`
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}