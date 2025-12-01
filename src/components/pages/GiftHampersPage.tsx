import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Gift, ShoppingCart, Star } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface GiftHamper {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  items: string[];
  isPopular?: boolean;
}

interface GiftHampersPageProps {
  onAddToCart: (item: any) => void;
}

export default function GiftHampersPage({ onAddToCart }: GiftHampersPageProps) {
  const [hampers] = useState<GiftHamper[]>([
    {
      id: 'hamper-1',
      name: 'Premium Hijab Collection',
      description: 'A curated selection of 5 premium hijabs in trending colors',
      price: 3999,
      originalPrice: 5499,
      image: 'https://images.unsplash.com/photo-1664849173063-8d8244ac3933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwaGFtcGVyJTIwYm94fGVufDF8fHx8MTc2MTE0Mjc2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      items: ['5 Premium Hijabs', 'Matching Undercaps', 'Hijab Pins', 'Gift Box', 'Greeting Card'],
      isPopular: true
    },
    {
      id: 'hamper-2',
      name: 'Luxury Party Wear Set',
      description: 'Elegant party wear hijabs with accessories for special occasions',
      price: 5999,
      originalPrice: 7999,
      image: 'https://images.unsplash.com/photo-1740733543221-ce35af9307fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnaWZ0JTIwYmFza2V0fGVufDF8fHx8MTc2MTE0Mjc2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      items: ['3 Luxury Hijabs', 'Premium Undercaps', 'Decorative Pins', 'Brooch Set', 'Luxury Gift Packaging'],
    },
    {
      id: 'hamper-3',
      name: 'Everyday Essential Bundle',
      description: 'Perfect everyday hijabs in versatile colors',
      price: 2499,
      originalPrice: 3499,
      image: 'https://images.unsplash.com/photo-1731686830798-01ca32301c22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3cmFwcGVkJTIwcHJlc2VudHN8ZW58MXx8fHwxNzYxMTQyNzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      items: ['4 Cotton Hijabs', 'Basic Undercaps', 'Magnetic Pins', 'Gift Box'],
    },
    {
      id: 'hamper-4',
      name: 'Bridal Special Hamper',
      description: 'Exquisite collection for the bride-to-be',
      price: 8999,
      originalPrice: 12999,
      image: 'https://images.unsplash.com/photo-1664849173063-8d8244ac3933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwaGFtcGVyJTIwYm94fGVufDF8fHx8MTc2MTE0Mjc2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      items: ['6 Premium Silk Hijabs', 'Embellished Undercaps', 'Pearl Pin Set', 'Designer Brooch', 'Luxury Gift Box', 'Personalized Note'],
      isPopular: true
    },
    {
      id: 'hamper-5',
      name: 'Ramadan Special Collection',
      description: 'Beautiful hijabs perfect for the holy month',
      price: 4499,
      originalPrice: 5999,
      image: 'https://images.unsplash.com/photo-1740733543221-ce35af9307fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnaWZ0JTIwYmFza2V0fGVufDF8fHx8MTc2MTE0Mjc2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      items: ['5 Prayer Hijabs', 'Cotton Undercaps', 'Prayer Mat', 'Tasbih', 'Gift Wrapping'],
    },
    {
      id: 'hamper-6',
      name: 'Corporate Professional Set',
      description: 'Sophisticated hijabs for the working woman',
      price: 3499,
      originalPrice: 4999,
      image: 'https://images.unsplash.com/photo-1731686830798-01ca32301c22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3cmFwcGVkJTIwcHJlc2VudHN8ZW58MXx8fHwxNzYxMTQyNzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      items: ['4 Solid Color Hijabs', 'Minimalist Undercaps', 'Straight Pins', 'Gift Box'],
    },
  ]);

  const handleAddToCart = (hamper: GiftHamper) => {
    onAddToCart({
      id: hamper.id,
      name: hamper.name,
      price: hamper.price,
      image: hamper.image,
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-rose-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gift className="h-10 w-10" />
            <h1 className="text-4xl md:text-5xl">Gift Hampers</h1>
          </div>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Thoughtfully curated gift hampers perfect for any occasion
          </p>
        </div>
      </div>

      {/* Hampers Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hampers.map((hamper) => (
            <Card key={hamper.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={hamper.image}
                  alt={hamper.name}
                  className="w-full h-64 object-cover"
                />
                {hamper.isPopular && (
                  <Badge className="absolute top-4 right-4 bg-yellow-500 text-white">
                    <Star className="h-3 w-3 mr-1 fill-current" />
                    Popular
                  </Badge>
                )}
                {hamper.originalPrice && (
                  <Badge className="absolute top-4 left-4 bg-red-600 text-white">
                    Save ₹{hamper.originalPrice - hamper.price}
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl mb-2">{hamper.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{hamper.description}</p>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-2">Includes:</p>
                  <ul className="space-y-1">
                    {hamper.items.map((item, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start">
                        <span className="text-pink-600 mr-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border-t pt-4 mt-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      {hamper.originalPrice && (
                        <div className="text-sm text-gray-400 line-through">
                          ₹{hamper.originalPrice}
                        </div>
                      )}
                      <div className="text-2xl text-pink-600">
                        ₹{hamper.price}
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => handleAddToCart(hamper)}
                    className="w-full bg-pink-600 hover:bg-pink-700"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Custom Hamper Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl mb-4">Want a Custom Hamper?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Create your own personalized gift hamper with your choice of hijabs and accessories
          </p>
          <Button size="lg" variant="outline" className="border-2 border-pink-600 text-pink-600 hover:bg-pink-50">
            <Gift className="h-5 w-5 mr-2" />
            Build Your Own Hamper
          </Button>
        </div>
      </div>
    </div>
  );
}
