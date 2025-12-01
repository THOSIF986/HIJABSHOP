// Payment service simulation for the checkout flow

export interface PaymentDetails {
  method: 'card' | 'upi' | 'netbanking' | 'wallet' | 'cod';
  details: any;
}

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  error?: string;
}

/**
 * Simulate payment processing
 * In a real application, this would integrate with actual payment gateways
 */
export const processPayment = async (paymentDetails: PaymentDetails, amount: number): Promise<PaymentResult> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Simulate different payment methods
  switch (paymentDetails.method) {
    case 'card':
      // Validate card details
      if (!paymentDetails.details.number || !paymentDetails.details.name || 
          !paymentDetails.details.expiry || !paymentDetails.details.cvv) {
        return {
          success: false,
          error: 'Please fill in all card details'
        };
      }
      
      // Simple card number validation (in reality, you'd use a proper library)
      const cardNumber = paymentDetails.details.number.replace(/\s/g, '');
      if (cardNumber.length < 16) {
        return {
          success: false,
          error: 'Invalid card number'
        };
      }
      
      // Simulate card processing (90% success rate)
      if (Math.random() > 0.1) {
        return {
          success: true,
          transactionId: `txn_${Date.now()}_${Math.floor(Math.random() * 1000)}`
        };
      } else {
        return {
          success: false,
          error: 'Card declined. Please check your details or try another payment method.'
        };
      }
      
    case 'upi':
      if (!paymentDetails.details.upiId) {
        return {
          success: false,
          error: 'Please enter your UPI ID'
        };
      }
      
      // Simulate UPI processing (95% success rate)
      if (Math.random() > 0.05) {
        return {
          success: true,
          transactionId: `upi_${Date.now()}_${Math.floor(Math.random() * 1000)}`
        };
      } else {
        return {
          success: false,
          error: 'UPI payment failed. Please try again or use another payment method.'
        };
      }
      
    case 'netbanking':
      if (!paymentDetails.details.bank) {
        return {
          success: false,
          error: 'Please select your bank'
        };
      }
      
      // Simulate net banking processing (92% success rate)
      if (Math.random() > 0.08) {
        return {
          success: true,
          transactionId: `nb_${Date.now()}_${Math.floor(Math.random() * 1000)}`
        };
      } else {
        return {
          success: false,
          error: 'Net banking transaction failed. Please try again or use another payment method.'
        };
      }
      
    case 'wallet':
      if (!paymentDetails.details.wallet) {
        return {
          success: false,
          error: 'Please select your wallet'
        };
      }
      
      // Simulate wallet processing (93% success rate)
      if (Math.random() > 0.07) {
        return {
          success: true,
          transactionId: `wallet_${Date.now()}_${Math.floor(Math.random() * 1000)}`
        };
      } else {
        return {
          success: false,
          error: 'Wallet payment failed. Please try again or use another payment method.'
        };
      }
      
    case 'cod':
      // COD always succeeds
      return {
        success: true,
        transactionId: `cod_${Date.now()}_${Math.floor(Math.random() * 1000)}`
      };
      
    default:
      return {
        success: false,
        error: 'Invalid payment method'
      };
  }
};

/**
 * Validate promo code
 */
export const validatePromoCode = (code: string, subtotal: number): { valid: boolean; discount: number; message: string } => {
  const codeUpper = code.toUpperCase();
  
  switch (codeUpper) {
    case 'SAVE10':
      const discount10 = subtotal * 0.1;
      return {
        valid: true,
        discount: discount10,
        message: `10% discount applied! You saved ₹${discount10.toFixed(2)}`
      };
      
    case 'SAVE20':
      const discount20 = subtotal * 0.2;
      return {
        valid: true,
        discount: discount20,
        message: `20% discount applied! You saved ₹${discount20.toFixed(2)}`
      };
      
    case 'FREESHIP':
      return {
        valid: true,
        discount: 0,
        message: 'Free shipping applied!'
      };
      
    default:
      return {
        valid: false,
        discount: 0,
        message: 'Invalid promo code'
      };
  }
};