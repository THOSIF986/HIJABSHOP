import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  colors: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isDealOfDay?: boolean;
  isNewArrival?: boolean;
  discount?: number;
  inStock?: boolean;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ProductsManagementProps {
  onEditProduct?: (productId: string) => void;
}

const PRODUCTS_KEY = 'products';

export default function ProductsManagement({ onEditProduct }: ProductsManagementProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
    
    // Listen for refresh events
    const handleRefresh = () => {
      fetchProducts();
    };
    
    window.addEventListener('refresh-products', handleRefresh);
    
    return () => {
      window.removeEventListener('refresh-products', handleRefresh);
    };
  }, []);

  const fetchProducts = () => {
    try {
      const storedProducts = localStorage.getItem(PRODUCTS_KEY);
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products from localStorage:', error);
      toast.error('Failed to load products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const saveProductsToStorage = (products: Product[]) => {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
      return true;
    } catch (error) {
      console.error('Error saving products to localStorage:', error);
      toast.error('Failed to save products');
      return false;
    }
  };

  const handleDelete = (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const updatedProducts = products.filter(product => product.id !== productId);
      const success = saveProductsToStorage(updatedProducts);
      
      if (success) {
        setProducts(updatedProducts);
        toast.success('Product deleted');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Error deleting product');
    }
  };

  const handleEditClick = (productId: string) => {
    console.log('Edit button clicked for product ID:', productId);
    console.log('Type of productId:', typeof productId);
    console.log('ProductId length:', productId.length);
    // If onEditProduct callback is provided, use it
    if (onEditProduct) {
      console.log('Calling onEditProduct callback');
      onEditProduct(productId);
    } else {
      console.log('No onEditProduct callback provided, using fallback');
      // Fallback to hash-based navigation
      window.location.hash = `#admin/products/edit/${productId}`;
    }
  };

  const handleAddProductClick = () => {
    console.log('Add Product button clicked');
    // For now, we'll use hash-based navigation for add product
    window.location.hash = '#admin/products/new';
    console.log('Hash set to: #admin/products/new');
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading products...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Products Management</CardTitle>
            <Button onClick={handleAddProductClick}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Image</th>
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Category</th>
                  <th className="text-left py-3 px-4">Price</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4">{product.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{product.category}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span>₹{product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ₹{product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        {product.isNew && (
                          <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                            New
                          </span>
                        )}
                        {product.isBestSeller && (
                          <span className="text-xs px-2 py-1 rounded-full bg-rose-100 text-rose-800">
                            Best Seller
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(product.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(product.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredProducts.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No products found
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}