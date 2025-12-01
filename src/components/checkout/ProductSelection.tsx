import React from 'react';
import { Button } from '../ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '../ShoppingCartDrawer';

interface ProductSelectionProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number | string, quantity: number) => void;
  onRemoveItem: (id: number | string) => void;
  onNext: () => void;
  onBack: () => void;
}

const ProductSelection: React.FC<ProductSelectionProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onNext,
  onBack
}) => {
  const hasItems = cartItems.length > 0;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Cart</h2>
      
      {hasItems ? (
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
              <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-lg">{item.name}</h3>
                {item.color && (
                  <p className="text-sm text-gray-600 mb-2">Color: {item.color}</p>
                )}
                <p className="text-lg font-semibold mb-4">₹{item.price.toFixed(2)}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center border rounded-md">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between pt-6">
            <Button variant="outline" onClick={onBack}>
              Previous Page
            </Button>
            <Button onClick={onNext} className="bg-pink-600 hover:bg-pink-700">
              Continue
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-6">Your cart is empty</p>
          <Button onClick={onBack} className="bg-pink-600 hover:bg-pink-700">
            Continue Shopping
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProductSelection;