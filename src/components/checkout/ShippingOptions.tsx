import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { ShippingInfo } from './CheckoutPage';

interface ShippingOptionsProps {
  onSelect: (info: ShippingInfo) => void;
  onBack: () => void;
  subtotal: number;
}

const ShippingOptions: React.FC<ShippingOptionsProps> = ({ onSelect, onBack, subtotal }) => {
  const [selectedOption, setSelectedOption] = useState<'standard' | 'express'>('standard');

  const shippingOptions = [
    {
      id: 'standard',
      name: 'Standard Delivery',
      description: 'Delivered in 3-5 business days',
      cost: subtotal > 499 ? 0 : 49,
      estimatedDelivery: '3-5 business days',
      codEligible: true
    },
    {
      id: 'express',
      name: 'Express Delivery',
      description: 'Delivered in 1-2 business days',
      cost: 99,
      estimatedDelivery: '1-2 business days',
      codEligible: true
    }
  ];

  const handleContinue = () => {
    const selected = shippingOptions.find(option => option.id === selectedOption);
    if (selected) {
      onSelect({
        method: selectedOption,
        cost: selected.cost,
        estimatedDelivery: selected.estimatedDelivery,
        codEligible: selected.codEligible
      });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Options</h2>
      
      <RadioGroup value={selectedOption} onValueChange={(value) => setSelectedOption(value as 'standard' | 'express')}>
        <div className="grid md:grid-cols-2 gap-6">
          {shippingOptions.map((option) => (
            <Card 
              key={option.id} 
              className={`cursor-pointer transition-all duration-200 ${
                selectedOption === option.id 
                  ? 'border-pink-500 border-2 shadow-lg bg-pink-50' 
                  : 'border-gray-200 hover:border-pink-300 hover:shadow-md'
              }`}
              onClick={() => setSelectedOption(option.id as 'standard' | 'express')}
            >
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between">
                  <span className="text-lg">{option.name}</span>
                  <div className={`flex items-center justify-center w-6 h-6 rounded-full border ${
                    selectedOption === option.id 
                      ? 'border-pink-500 bg-pink-500' 
                      : 'border-gray-300'
                  }`}>
                    {selectedOption === option.id && (
                      <div className="w-3 h-3 rounded-full bg-white"></div>
                    )}
                  </div>
                </CardTitle>
                <CardDescription>{option.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2">
                  <p className={`font-bold text-lg ${
                    selectedOption === option.id 
                      ? 'text-pink-600' 
                      : 'text-gray-900'
                  }`}>
                    {option.cost === 0 ? 'FREE' : `₹${option.cost}`}
                  </p>
                  <p className="text-sm text-gray-600">
                    Estimated delivery: {option.estimatedDelivery}
                  </p>
                  {option.cost > 0 && subtotal <= 499 && (
                    <p className="text-sm text-green-600">
                      Free shipping on orders above ₹499
                    </p>
                  )}
                  {selectedOption === option.id && (
                    <div className="mt-2 inline-flex items-center rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-pink-800">
                      Selected
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </RadioGroup>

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

export default ShippingOptions;