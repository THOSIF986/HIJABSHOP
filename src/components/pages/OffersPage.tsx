import { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import { Badge } from '../ui/badge';
import { Percent } from 'lucide-react';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Product } from '../ProductCard';

interface ProductWithDiscount extends Product {
  discount?: number;
}

interface OffersPageProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  cartItems?: any[]; // Add cart items prop
  onCartClick?: () => void; // Add cart click handler
}

export default function OffersPage({ onProductClick, onAddToCart, cartItems = [], onCartClick }: OffersPageProps) {
  const [offerProducts, setOfferProducts] = useState<ProductWithDiscount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOfferProducts();
  }, []);

  const fetchOfferProducts = async () => {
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
        // Filter products that have discounts
        const productsWithOffers = data.products.filter((p: ProductWithDiscount) => 
          p.discount && p.discount > 0
        );
        setOfferProducts(productsWithOffers);
      }
    } catch (error) {
      console.error('Error fetching offer products:', error);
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
            <p className="mt-4 text-gray-600">Loading offers...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-pink-600 to-pink-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Percent className="h-10 w-10" />
            <h1 className="text-4xl md:text-5xl">BH Offers</h1>
          </div>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Exclusive deals and discounts on premium hijabs. Limited time offers!
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 py-12">
        {offerProducts.length === 0 ? (
          <div className="text-center py-16">
            <Percent className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl text-gray-600 mb-2">No Offers Available</h2>
            <p className="text-gray-500">Check back soon for exciting deals!</p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {offerProducts.length} {offerProducts.length === 1 ? 'Product' : 'Products'} on Offer
              </Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {offerProducts.map((product) => (
                <div key={product.id}>
                  <ProductCard
                    product={product}
                    onQuickView={onProductClick}
                    onAddToCart={onAddToCart}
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