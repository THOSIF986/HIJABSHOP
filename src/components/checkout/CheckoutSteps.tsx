import React from 'react';

interface CheckoutStepsProps {
  currentStep: number;
}

const CheckoutSteps: React.FC<CheckoutStepsProps> = ({ currentStep }) => {
  const steps = [
    { id: 1, name: 'Cart', description: 'Review items' },
    { id: 2, name: 'Authentication', description: 'Login or guest' },
    { id: 3, name: 'Address', description: 'Delivery details' },
    { id: 4, name: 'Shipping', description: 'Delivery options' },
    { id: 5, name: 'Payment', description: 'Payment method' },
    { id: 6, name: 'Summary', description: 'Review order' },
    { id: 7, name: 'Confirmation', description: 'Order placed' },
  ];

  return (
    <div className="mb-8">
      <ol className="flex items-center w-full">
        {steps.map((step) => (
          <li
            key={step.id}
            className={`flex items-center ${
              step.id < steps.length ? 'w-full' : ''
            }`}
          >
            <div
              className={`flex items-center ${
                step.id < steps.length ? 'w-full' : ''
              }`}
            >
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  currentStep >= step.id
                    ? 'bg-pink-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step.id}
              </div>
              <div className="ml-2">
                <p
                  className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-pink-600' : 'text-gray-500'
                  }`}
                >
                  {step.name}
                </p>
                <p className="text-xs text-gray-500 hidden md:block">
                  {step.description}
                </p>
              </div>
            </div>
            {step.id < steps.length && (
              <div
                className={`flex-auto h-1 ${
                  currentStep > step.id ? 'bg-pink-600' : 'bg-gray-200'
                }`}
              ></div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default CheckoutSteps;