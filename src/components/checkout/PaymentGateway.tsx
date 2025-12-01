import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { PaymentInfo } from './CheckoutPage';
import { processPayment } from '../../services/paymentService';

interface PaymentGatewayProps {
  onSelect: (info: PaymentInfo) => void;
  onBack: () => void;
  total: number;
}

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ onSelect, onBack, total }) => {
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'upi' | 'netbanking' | 'wallet' | 'cod'>('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [upiId, setUpiId] = useState('');
  const [netbankingBank, setNetbankingBank] = useState('');
  const [wallet, setWallet] = useState('');

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContinue = async () => {
    let paymentDetails: any = {};

    switch (selectedMethod) {
      case 'card':
        paymentDetails = { ...cardDetails };
        break;
      case 'upi':
        paymentDetails = { upiId };
        break;
      case 'netbanking':
        paymentDetails = { bank: netbankingBank };
        break;
      case 'wallet':
        paymentDetails = { wallet };
        break;
      case 'cod':
        paymentDetails = {};
        break;
    }

    // In a real app, we would process the payment here
    // For now, we'll just pass the payment info to the next step
    onSelect({
      method: selectedMethod,
      details: paymentDetails
    });
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts: string[] = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardDetails(prev => ({
      ...prev,
      number: formatted
    }));
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value);
    setCardDetails(prev => ({
      ...prev,
      expiry: formatted
    }));
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'upi', name: 'UPI', icon: '📲' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    { id: 'wallet', name: 'Wallet', icon: '💰' },
    { id: 'cod', name: 'Cash on Delivery', icon: '💵' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <RadioGroup value={selectedMethod} onValueChange={(value) => setSelectedMethod(value as any)}>
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <Card 
                  key={method.id} 
                  className={`cursor-pointer ${selectedMethod === method.id ? 'border-pink-500 border-2' : ''}`}
                  onClick={() => setSelectedMethod(method.id as any)}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <span className="text-2xl mr-3">{method.icon}</span>
                        {method.name}
                      </span>
                      <RadioGroupItem value={method.id} id={method.id} className="h-5 w-5" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedMethod === 'card' && method.id === 'card' && (
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="number">Card Number</Label>
                          <Input
                            id="number"
                            name="number"
                            value={cardDetails.number}
                            onChange={handleCardNumberChange}
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Cardholder Name</Label>
                          <Input
                            id="name"
                            name="name"
                            value={cardDetails.name}
                            onChange={handleCardChange}
                            placeholder="Name on card"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input
                              id="expiry"
                              name="expiry"
                              value={cardDetails.expiry}
                              onChange={handleExpiryChange}
                              placeholder="MM/YY"
                              maxLength={5}
                            />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV</Label>
                            <Input
                              id="cvv"
                              name="cvv"
                              type="password"
                              value={cardDetails.cvv}
                              onChange={handleCardChange}
                              placeholder="123"
                              maxLength={3}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedMethod === 'upi' && method.id === 'upi' && (
                      <div>
                        <Label htmlFor="upiId">UPI ID</Label>
                        <Input
                          id="upiId"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="yourname@upi"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          You will be redirected to your UPI app to complete the payment
                        </p>
                      </div>
                    )}

                    {selectedMethod === 'netbanking' && method.id === 'netbanking' && (
                      <div>
                        <Label htmlFor="netbankingBank">Select Bank</Label>
                        <select
                          id="netbankingBank"
                          value={netbankingBank}
                          onChange={(e) => setNetbankingBank(e.target.value)}
                          className="w-full p-2 border rounded-md"
                        >
                          <option value="">Select your bank</option>
                          <option value="sbi">State Bank of India</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="axis">Axis Bank</option>
                          <option value="kotak">Kotak Mahindra Bank</option>
                        </select>
                      </div>
                    )}

                    {selectedMethod === 'wallet' && method.id === 'wallet' && (
                      <div>
                        <Label htmlFor="wallet">Select Wallet</Label>
                        <select
                          id="wallet"
                          value={wallet}
                          onChange={(e) => setWallet(e.target.value)}
                          className="w-full p-2 border rounded-md"
                        >
                          <option value="">Select your wallet</option>
                          <option value="paytm">Paytm</option>
                          <option value="phonepe">PhonePe</option>
                          <option value="amazonpay">Amazon Pay</option>
                          <option value="flipkartpay">Flipkart Pay Later</option>
                        </select>
                      </div>
                    )}

                    {selectedMethod === 'cod' && method.id === 'cod' && (
                      <div>
                        <p className="text-gray-600">
                          Pay with cash at the time of delivery. Please keep exact change if possible.
                        </p>
                        <p className="text-sm text-gray-500 mt-2">
                          A nominal fee of ₹20 may be charged for COD orders
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </RadioGroup>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Amount</span>
                  <span className="font-semibold">₹{total.toFixed(2)}</span>
                </div>
                <div className="text-sm text-gray-500">
                  All transactions are secure and encrypted
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onBack}>
          Previous Page
        </Button>
        <Button onClick={handleContinue} className="bg-pink-600 hover:bg-pink-700">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default PaymentGateway;