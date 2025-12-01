import { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import { Badge } from '../ui/badge';
import { Sparkles } from 'lucide-react';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Product } from '../ProductCard';

interface NewArrivalsPageProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  cartItems?: any[]; // Add cart items prop
  onCartClick?: () => void; // Add cart click handler
}

interface ProductWithArrival extends Product {
  isNewArrival?: boolean;
  createdAt?: string;
  inStock?: boolean;
}

export default function NewArrivalsPage({ onProductClick, onAddToCart, cartItems = [], onCartClick }: NewArrivalsPageProps) {
  const [newProducts, setNewProducts] = useState<ProductWithArrival[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNewArrivals();
  }, []);

  const fetchNewArrivals = async () => {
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
        // Filter products marked as new arrivals or created in last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const newArrivals = data.products.filter((p: ProductWithArrival) => {
          if (p.isNewArrival) return true;
          if (p.createdAt) {
            const createdDate = new Date(p.createdAt);
            return createdDate >= thirtyDaysAgo;
          }
          return false;
        });
        
        // Sort by creation date, newest first
        newArrivals.sort((a: ProductWithArrival, b: ProductWithArrival) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB.getTime() - dateA.getTime();
        });
        
        setNewProducts(newArrivals);
      }
    } catch (error) {
      console.error('Error fetching new arrivals:', error);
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
            <p className="mt-4 text-gray-600">Loading new arrivals...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="h-10 w-10" />
            <h1 className="text-4xl md:text-5xl">New Arrivals</h1>
          </div>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Discover our latest collection of premium hijabs, fresh designs just for you!
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 py-12">
        {newProducts.length === 0 ? (
          <div className="text-center py-16">
            <Sparkles className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl text-gray-600 mb-2">No New Arrivals Yet</h2>
            <p className="text-gray-500">Check back soon for fresh new designs!</p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-purple-100 text-purple-700">
                ✨ {newProducts.length} {newProducts.length === 1 ? 'New Product' : 'New Products'}
              </Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {newProducts.map((product) => (
                <div key={product.id}>
                  <ProductCard
                    product={product}
                    onQuickView={() => onProductClick(product)}
                    onAddToCart={() => onAddToCart(product)}
                    isInCart={cartItems.some((item: any) => String(item.id) === String(product.id))}
                    onGoToCart={onCartClick}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}