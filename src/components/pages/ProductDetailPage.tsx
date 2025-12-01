import { useState, useEffect } from 'react';
import { Heart, ShoppingCart, MapPin, ChevronLeft, ChevronRight, Truck, ShieldCheck, RotateCcw, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import type { Product } from '../ProductCard';

interface ProductDetailPageProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number, color: string) => void;
  onClose: () => void;
  onNavigateNext?: () => void;
  onNavigatePrevious?: () => void;
  allProducts?: Product[];
}

export default function ProductDetailPage({
  product,
  onAddToCart,
  onClose,
  onNavigateNext,
  onNavigatePrevious,
}: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [pincode, setPincode] = useState('');
  const [pincodeChecked, setPincodeChecked] = useState(false);
  const [isServiceable, setIsServiceable] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [currentImages, setCurrentImages] = useState<string[]>([]);

  // Update images when color or product changes
  useEffect(() => {
    let images: string[] = [];
    
    if (selectedColor && product.colorImages?.[selectedColor]) {
      // Use color-specific images if available
      const colorImages = product.colorImages[selectedColor];
      images = [colorImages.mainImage, ...colorImages.galleryImages];
    } else if (product.images && product.images.length > 0) {
      // Fallback to general images
      images = [product.image, ...product.images];
    } else {
      // Fallback to just the main image
      images = [product.image];
    }
    
    setCurrentImages(images);
    setSelectedImageIndex(0); // Reset to first image when color changes
  }, [selectedColor, product]);

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedColor);
  };

  const handleCheckPincode = () => {
    if (pincode.length === 6) {
      setPincodeChecked(true);
      // Simulate pincode check - you can replace with actual API call
      setIsServiceable(true);
    }
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <button onClick={onClose} className="hover:text-gray-900">HOME</button>
              <span>/</span>
              <span>SHOP</span>
              <span>/</span>
              <span className="text-gray-900 uppercase">{product.name}</span>
            </div>
            
            {/* Navigation Arrows */}
            <div className="flex items-center gap-2">
              {onNavigatePrevious && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onNavigatePrevious}
                  className="rounded-full"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
              )}
              {onNavigateNext && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onNavigateNext}
                  className="rounded-full"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Product Images */}
          <div className="max-w-lg mx-auto md:mx-0">
            {/* Main Image */}
            <div className="relative aspect-[4/5] max-h-[500px] rounded-lg overflow-hidden bg-white mb-4">
              {currentImages.length > 0 && (
                <ImageWithFallback
                  src={currentImages[selectedImageIndex]}
                  alt={`${product.name} - ${selectedColor || 'Default'}`}
                  className="w-full h-full object-cover"
                />
              )}
              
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
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {currentImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImageIndex === index ? 'border-black' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

          </div>

          {/* Right - Product Info */}
          <div>
            <h1 className="text-3xl md:text-4xl font-medium mb-4 uppercase">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-600">(128) Reviews</span>
            </div>
            
            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold">₹{product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-500 line-through">
                  ₹{product.originalPrice.toFixed(2)}
                </span>
              )}
              {discount > 0 && (
                <Badge variant="destructive" className="text-sm">{discount}% OFF</Badge>
              )}
            </div>

            {/* Stock Status */}
            <p className="text-green-600 mb-8 flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-600 mr-2"></span>
              In stock - Ready to ship
            </p>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-8">
                <label className="block mb-3 font-medium text-lg">
                  Color: <span className="font-normal">{selectedColor}</span>
                </label>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${
                        selectedColor === color 
                          ? 'border-black scale-110 ring-2 ring-black ring-opacity-20' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block mb-3 font-medium text-lg">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-12 w-12"
                  >
                    -
                  </Button>
                  <span className="w-16 text-center text-lg">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-12 w-12"
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <Button
                className="flex-1 bg-black text-white hover:bg-gray-800 h-14 text-lg"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                ADD TO CART
              </Button>
              <Button variant="outline" size="icon" className="h-14 w-14">
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Delivery Info */}
            <div className="border-t border-b border-gray-200 py-6 mb-8">
              <h3 className="font-medium text-lg mb-4">Delivery & Returns</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Truck className="h-5 w-5 text-gray-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Free Delivery</p>
                    <p className="text-sm text-gray-600">Enter pincode for delivery date</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-gray-600 mt-0.5" />
                  <div>
                    <p className="font-medium">100% Authentic</p>
                    <p className="text-sm text-gray-600">All products are genuine</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RotateCcw className="h-5 w-5 text-gray-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Easy Returns</p>
                    <p className="text-sm text-gray-600">30-day hassle-free returns</p>
                  </div>
                </div>
              </div>
              
              {/* Check Serviceable Pincode */}
              <div className="mt-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Enter pincode"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="pl-10"
                      maxLength={6}
                    />
                  </div>
                  <Button 
                    variant="default" 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={handleCheckPincode}
                    disabled={pincode.length !== 6}
                  >
                    Check
                  </Button>
                </div>
                {pincodeChecked && (
                  <p className={`mt-2 text-sm ${isServiceable ? 'text-green-600' : 'text-red-600'}`}>
                    {isServiceable 
                      ? '✓ Delivery available at this location' 
                      : '✗ Delivery not available at this location'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description and Reviews Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger 
                value="description" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent px-6 py-3 text-lg font-medium"
              >
                Description
              </TabsTrigger>
              <TabsTrigger 
                value="reviews" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent px-6 py-3 text-lg font-medium"
              >
                Reviews (128)
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="mt-6 py-6">
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg">
                  Experience elegance with our luxury hijabs, crafted from soft, flowy shimmery 
                  chiffon and embellished with fine shimmer stone work. The fabric itself is shimmery 
                  Designed to reflect Dubai's signature glamour, these hijabs offer a lightweight, 
                  comfortable fit while adding a touch of sparkle that elevates any outfit.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4 text-lg">
                  Perfect for special occasions, weddings, or adding elegance to your everyday style. 
                  Made from high-quality, breathable fabric that drapes beautifully and stays in place 
                  throughout the day.
                </p>
                
                <h3 className="text-xl font-medium mt-8 mb-4">Features:</h3>
                <ul className="space-y-2 text-lg">
                  <li className="flex items-start">
                    <span className="text-black mr-2">✓</span>
                    <span>Premium breathable fabric</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-2">✓</span>
                    <span>Elegant shimmer finish</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-2">✓</span>
                    <span>Easy to style and maintain</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-2">✓</span>
                    <span>Perfect drape and fall</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-2">✓</span>
                    <span>Available in multiple colors</span>
                  </li>
                </ul>
              </div>
            </TabsContent>
            
            <TabsContent value="reviews" className="mt-6 py-6">
              <div className="space-y-8">
                {/* Review Summary */}
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/3">
                    <div className="text-center p-6 bg-gray-50 rounded-lg">
                      <div className="text-5xl font-bold">4.5</div>
                      <div className="flex justify-center mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <div className="text-gray-600 mt-2">128 Reviews</div>
                    </div>
                  </div>
                  
                  <div className="md:w-2/3">
                    <div className="space-y-4">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center">
                          <div className="w-12 text-sm">{stars} star</div>
                          <div className="flex-1 mx-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-yellow-400 rounded-full" 
                              style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 7 : stars === 2 ? 2 : 1}%` }}
                            ></div>
                          </div>
                          <div className="w-12 text-sm text-right">{stars === 5 ? '70%' : stars === 4 ? '20%' : stars === 3 ? '7%' : stars === 2 ? '2%' : '1%'}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Sample Reviews */}
                <div className="space-y-6">
                  {[1, 2].map((review) => (
                    <div key={review} className="border-b border-gray-200 pb-6">
                      <div className="flex justify-between mb-2">
                        <div className="font-medium">Customer {review}</div>
                        <div className="text-gray-500 text-sm">2 days ago</div>
                      </div>
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-gray-700">
                        This hijab is absolutely beautiful! The quality is excellent and the shimmer 
                        detail is just perfect for special occasions. I received many compliments when 
                        I wore it to a wedding.
                      </p>
                    </div>
                  ))}
                </div>
                
                <Button variant="outline">Load More Reviews</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}