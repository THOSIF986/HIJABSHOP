import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';

export interface Product {
  id: number | string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[]; // Multiple images support
  category: string;
  colors?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  // Color-specific images
  colorImages?: {
    [color: string]: {
      mainImage: string;
      galleryImages: string[];
    };
  };
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onProductClick?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  isInCart?: boolean;
  onGoToCart?: () => void;
}

export default function ProductCard({ 
  product, 
  onAddToCart, 
  onProductClick, 
  onQuickView,
  isInCart = false, 
  onGoToCart 
}: ProductCardProps) {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleProductClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onProductClick) {
      onProductClick(product);
    } else if (onQuickView) {
      onQuickView(product);
    }
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInCart && onGoToCart) {
      onGoToCart();
    } else if (onAddToCart) {
      onAddToCart(product);
    }
  };

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg mb-4 bg-gray-100" onClick={handleProductClick}>
        <div className="aspect-[3/4]">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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

        {/* Hover Actions */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full bg-white hover:bg-gray-100"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        {/* Quick Add Button */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            className="w-full bg-black text-white hover:bg-gray-800"
            onClick={handleAddToCartClick}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {isInCart ? 'Go to Cart' : 'Add to Cart'}
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div onClick={handleProductClick}>
        <p className="text-sm text-gray-600 mb-1">{product.category}</p>
        <h3 className="mb-2">{product.name}</h3>
        
        {/* Colors */}
        <div className="flex gap-1 mb-2">
          {product.colors && product.colors.slice(0, 4).map((color, index) => (
            <div
              key={index}
              className="w-5 h-5 rounded-full border border-gray-300"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
          {product.colors && product.colors.length > 4 && (
            <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center bg-gray-100 text-xs">
              +{product.colors.length - 4}
            </div>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg">₹{product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ₹{product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}