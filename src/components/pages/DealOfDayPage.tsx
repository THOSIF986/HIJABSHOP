import { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import { Badge } from '../ui/badge';
import { Clock, Zap } from 'lucide-react';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Product } from '../ProductCard';

interface DealOfDayPageProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  cartItems?: any[];
  onCartClick?: () => void;
}

export default function DealOfDayPage({ onProductClick, onAddToCart, cartItems = [], onCartClick }: DealOfDayPageProps) {
  const [dealProduct, setDealProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    fetchDealOfDay();
  }, []);

  useEffect(() => {
    // Countdown timer - resets at midnight
    const timer = setInterval(() => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      
      const diff = tomorrow.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fetchDealOfDay = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/products`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        // Find product marked as deal of day
        const deal = data.products.find((p: Product) => (p as any).isDealOfDay);
        setDealProduct(deal || null);
      }
    } catch (error) {
      console.error('Error fetching deal of day:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading deal of the day...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="h-10 w-10 animate-pulse" />
            <h1 className="text-4xl md:text-5xl">Deal of the Day</h1>
          </div>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-6">
            Today's exclusive deal with unbeatable prices!
          </p>
          
          {/* Countdown Timer */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <Clock className="h-6 w-6" />
            <div className="flex gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <div className="text-3xl">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs opacity-75">Hours</div>
              </div>
              <div className="text-3xl">:</div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <div className="text-3xl">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs opacity-75">Minutes</div>
              </div>
              <div className="text-3xl">:</div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <div className="text-3xl">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs opacity-75">Seconds</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deal Product Section */}
      <div className="container mx-auto px-4 py-12">
        {!dealProduct ? (
          <div className="text-center py-16">
            <Zap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl text-gray-600 mb-2">No Deal Available Today</h2>
            <p className="text-gray-500">Check back tomorrow for amazing deals!</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 text-center">
              <Badge variant="destructive" className="text-lg px-6 py-2 mb-4">
                🔥 Today's Exclusive Deal
              </Badge>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              {dealProduct && (
                <ProductCard
                  product={dealProduct}
                  onProductClick={onProductClick}
                  onAddToCart={onAddToCart}
                  isInCart={cartItems.some((item: any) => String(item.id) === String(dealProduct.id))}
                  onGoToCart={onCartClick}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}