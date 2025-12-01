import { X, Heart, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { useState } from 'react';
import type { Product } from './ProductCard';

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart: (product: Product, quantity: number, color: string) => void;
}

export default function ProductDetailModal({
  isOpen,
  onClose,
  product,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedColor || product.colors[0]);
    onClose();
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <div className="grid md:grid-cols-2 gap-8 p-6">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isNew && (
                <Badge className="bg-black text-white">New</Badge>
              )}
              {product.isBestSeller && (
                <Badge className="bg-rose-500 text-white">Best Seller</Badge>
              )}
              {discount > 0 && (
                <Badge variant="destructive">{discount}% OFF</Badge>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 rounded-full bg-white hover:bg-gray-100"
            >
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <Button
              variant="ghost"
              size="icon"
              className="self-end -mt-2 -mr-2 md:hidden"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>

            <p className="text-sm text-gray-600 mb-2">{product.category}</p>
            <h2 className="text-3xl mb-4">{product.name}</h2>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">₹{product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through">
                  ₹{product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6">
              Experience the perfect blend of style and comfort with our premium hijab. 
              Made from high-quality, breathable fabric that drapes beautifully and stays 
              in place throughout the day. Perfect for any occasion, from everyday wear to 
              special events.
            </p>

            {/* Color Selection */}
            <div className="mb-6">
              <label className="block mb-3">
                Select Color
              </label>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color 
                        ? 'border-black scale-110' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Premium breathable fabric</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Easy to style and maintain</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Available in multiple colors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Free shipping on orders over ₹798</span>
                </li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-auto">
              <Button
                className="flex-1 bg-black text-white hover:bg-gray-800"
                size="lg"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex-1"
              >
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
