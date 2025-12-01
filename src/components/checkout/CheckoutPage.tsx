import React, { useState, useEffect } from 'react';
import { CartItem } from '../ShoppingCartDrawer';
import CheckoutSteps from './CheckoutSteps.tsx';
import ProductSelection from './ProductSelection.tsx';
import CartSummary from './CartSummary.tsx';
import UserAuthentication from './UserAuthentication.tsx';
import AddressForm from './AddressForm.tsx';
import ShippingOptions from './ShippingOptions.tsx';
import PaymentGateway from './PaymentGateway.tsx';
import OrderSummary from './OrderSummary.tsx';
import OrderConfirmation from './OrderConfirmation.tsx';
import { Order, generateOrderId, saveOrder } from '../../services/orderService';
import { validatePromoCode } from '../../services/paymentService';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number | string, quantity: number) => void;
  onRemoveItem: (id: number | string) => void;
  onBackToStore: () => void;
  currentUser: { email: string; name: string; role: 'user' | 'admin' } | null; // Add currentUser prop
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  saveAddress: boolean;
}

export interface ShippingInfo {
  method: 'standard' | 'express';
  cost: number;
  estimatedDelivery: string;
  codEligible: boolean;
}

export interface PaymentInfo {
  method: 'card' | 'upi' | 'netbanking' | 'wallet' | 'cod';
  details: any;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onBackToStore,
  currentUser // Destructure currentUser
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo | null>(null);
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);

  // Check if user is already authenticated and skip authentication step if so
  useEffect(() => {
    if (currentUser && currentStep === 2) {
      // Pre-fill customer info with currentUser data
      setCustomerInfo({
        name: currentUser.name,
        email: currentUser.email,
        phone: '', // Phone still needs to be collected
        address: '',
        city: '',
        state: '',
        pincode: '',
        saveAddress: false
      });
      
      // Skip authentication step (step 2) if user is already logged in
      setCurrentStep(3);
    }
  }, [currentUser, currentStep]);

  // Calculate cart totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = shippingInfo?.cost || 0;
  const discount = promoDiscount;
  const total = subtotal + shipping - discount;

  // Handle promo code application
  const applyPromoCode = () => {
    const result = validatePromoCode(promoCode, subtotal);
    if (result.valid) {
      setPromoDiscount(result.discount);
      alert(result.message);
    } else {
      setPromoDiscount(0);
      alert(result.message);
    }
  };

  // Handle step navigation
  const goToNextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 8));
  };

  const goToPreviousStep = () => {
    // If user is logged in, we need to handle the skipped authentication step
    if (currentUser) {
      if (currentStep === 3) {
        // Going back from address form (step 3) to product selection (step 1) for logged-in users
        setCurrentStep(1);
      } else {
        // For other steps, just go back normally but skip step 2
        setCurrentStep(prev => {
          if (prev === 1) return 1; // Can't go back from first step
          if (prev === 3) return 1; // Skip authentication step when going back from address form
          return Math.max(prev - 1, 1);
        });
      }
    } else {
      // Normal step navigation for non-logged-in users
      setCurrentStep(prev => Math.max(prev - 1, 1));
    }
  };

  // Handle customer info submission
  const handleCustomerInfoSubmit = (info: CustomerInfo) => {
    setCustomerInfo(info);
    goToNextStep();
  };

  // Handle shipping info selection
  const handleShippingSelect = (info: ShippingInfo) => {
    setShippingInfo(info);
    goToNextStep();
  };

  // Handle payment method selection
  const handlePaymentSelect = (info: PaymentInfo) => {
    setPaymentInfo(info);
    goToNextStep();
  };

  // Handle order confirmation
  const handleConfirmOrder = () => {
    if (!customerInfo || !shippingInfo || !paymentInfo) return;

    const newOrder: Order = {
      id: generateOrderId(),
      customerInfo: {
        name: customerInfo.name,
        email: customerInfo.email,
        phone: customerInfo.phone,
        address: `${customerInfo.address}, ${customerInfo.landmark ? customerInfo.landmark + ', ' : ''}${customerInfo.city}, ${customerInfo.state} - ${customerInfo.pincode}`
      },
      items: [...cartItems],
      total: total,
      status: 'pending',
      createdAt: new Date()
    };

    saveOrder(newOrder);
    setOrder(newOrder);
    goToNextStep();
  };

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ProductSelection
            cartItems={cartItems}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
            onNext={goToNextStep}
            onBack={onBackToStore}
          />
        );
      case 2:
        // Only show authentication step if user is not logged in
        if (!currentUser) {
          return (
            <UserAuthentication
              onNext={goToNextStep}
              onBack={goToPreviousStep}
            />
          );
        }
        // If user is logged in, this step is skipped
        return null;
      case 3:
        return (
          <AddressForm
            onSubmit={handleCustomerInfoSubmit}
            onBack={goToPreviousStep}
            initialData={customerInfo || undefined}
          />
        );
      case 4:
        return (
          <ShippingOptions
            onSelect={handleShippingSelect}
            onBack={goToPreviousStep}
            subtotal={subtotal}
          />
        );
      case 5:
        return (
          <PaymentGateway
            onSelect={handlePaymentSelect}
            onBack={goToPreviousStep}
            total={total}
          />
        );
      case 6:
        return (
          <OrderSummary
            cartItems={cartItems}
            customerInfo={customerInfo}
            shippingInfo={shippingInfo}
            paymentInfo={paymentInfo}
            subtotal={subtotal}
            shipping={shipping}
            discount={discount}
            total={total}
            onConfirm={handleConfirmOrder}
            onBack={goToPreviousStep}
            promoCode={promoCode}
            setPromoCode={setPromoCode}
            applyPromoCode={applyPromoCode}
          />
        );
      case 7:
        return order ? (
          <OrderConfirmation
            order={order}
            onBackToStore={onBackToStore}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Checkout
            </h1>
            <p className="text-gray-600 mt-2">
              Complete your purchase in just a few steps
            </p>
          </div>

          {/* Improved layout with better spacing and responsiveness */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content - Adjusted width and spacing */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <CheckoutSteps currentStep={currentStep} />
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6">
                {renderStep()}
              </div>
            </div>

            {/* Sidebar - Cart Summary - Adjusted width and spacing */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
                <CartSummary
                  cartItems={cartItems}
                  subtotal={subtotal}
                  shipping={shipping}
                  discount={discount}
                  total={total}
                  promoCode={promoCode}
                  setPromoCode={setPromoCode}
                  applyPromoCode={applyPromoCode}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;