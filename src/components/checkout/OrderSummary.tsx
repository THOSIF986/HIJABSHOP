import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { CustomerInfo, ShippingInfo, PaymentInfo } from './CheckoutPage';
import { CartItem } from '../ShoppingCartDrawer';
import { validatePromoCode } from '../../services/paymentService';

interface OrderSummaryProps {
  cartItems: CartItem[];
  customerInfo: CustomerInfo | null;
  shippingInfo: ShippingInfo | null;
  paymentInfo: PaymentInfo | null;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  onConfirm: () => void;
  onBack: () => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  applyPromoCode: (discount: number) => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  cartItems,
  customerInfo,
  shippingInfo,
  paymentInfo,
  subtotal,
  shipping,
  discount,
  total,
  onConfirm,
  onBack,
  promoCode,
  setPromoCode,
  applyPromoCode
}) => {
  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'card': return 'Credit/Debit Card';
      case 'upi': return 'UPI';
      case 'netbanking': return 'Net Banking';
      case 'wallet': return 'Wallet';
      case 'cod': return 'Cash on Delivery';
      default: return method;
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Order</h2>
      
      <div className="space-y-6">
        {/* Order Items */}
        <Card>
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{item.name}</h3>
                    {item.color && (
                      <p className="text-sm text-gray-600">Color: {item.color}</p>
                    )}
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      <p className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Delivery Address */}
          <Card>
            <CardHeader>
              <CardTitle>Delivery Address</CardTitle>
            </CardHeader>
            <CardContent>
              {customerInfo && (
                <div className="text-sm">
                  <p className="font-medium">{customerInfo.name}</p>
                  <p>{customerInfo.address}</p>
                  {customerInfo.landmark && <p>{customerInfo.landmark}</p>}
                  <p>{customerInfo.city}, {customerInfo.state} - {customerInfo.pincode}</p>
                  <p className="mt-2">Phone: {customerInfo.phone}</p>
                  <p>Email: {customerInfo.email}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment & Shipping */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Method</CardTitle>
              </CardHeader>
              <CardContent>
                {shippingInfo && (
                  <div className="text-sm">
                    <p className="font-medium">
                      {shippingInfo.method === 'standard' ? 'Standard Delivery' : 'Express Delivery'}
                    </p>
                    <p className="text-gray-600">Estimated delivery: {shippingInfo.estimatedDelivery}</p>
                    <p className="mt-1">
                      {shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                {paymentInfo && (
                  <div className="text-sm">
                    <p className="font-medium">{getPaymentMethodName(paymentInfo.method)}</p>
                    {paymentInfo.method === 'cod' && (
                      <p className="text-gray-600">Pay at the time of delivery</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Price Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Price Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span>
              </div>
              
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <Button onClick={applyPromoCode} variant="outline">
                  Apply
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Previous Page
          </Button>
          <Button onClick={onConfirm} className="bg-pink-600 hover:bg-pink-700">
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;