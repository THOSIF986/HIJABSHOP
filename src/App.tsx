import { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard, { Product } from './components/ProductCard';
import ShoppingCartDrawer, { CartItem } from './components/ShoppingCartDrawer';
import ProductDetailPage from './components/pages/ProductDetailPage';
import CategoryFilter from './components/CategoryFilter';
import Footer from './components/Footer';
import AdminPage from './components/AdminPage';
import OffersPage from './components/pages/OffersPage';
import DealOfDayPage from './components/pages/DealOfDayPage';
import NewArrivalsPage from './components/pages/NewArrivalsPage';
import GiftHampersPage from './components/pages/GiftHampersPage';
import CustomDesignPage from './components/pages/CustomDesignPage';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';
import { projectId, publicAnonKey } from './utils/supabase/info';
import LoginPage from './components/pages/LoginPage';
import UserAccountPage from './components/pages/UserAccountPage';
import OrderConfirmationPage from './components/pages/OrderConfirmationPage';
import CustomerDetailsPage from './components/pages/CustomerDetailsPage';
import ProductFormPage from './components/admin/ProductFormPage';
import CheckoutPage from './components/checkout/CheckoutPage';

// Mock product data
const products: Product[] = [
  {
    id: 1,
    name: 'Classic Black Hijab',
    price: 2074,
    originalPrice: 2904,
    image: 'https://images.unsplash.com/photo-1668415397319-2e24cdb438ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWphYiUyMGZhc2hpb24lMjB3b21hbnxlbnwxfHx8fDE3NjA4Nzk5MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Premium Collection',
    colors: ['#000000', '#1a1a1a', '#2d2d2d'],
    isBestSeller: true,
  },
  {
    id: 2,
    name: 'Silk Elegance Hijab',
    price: 3319,
    image: 'https://images.unsplash.com/photo-1673908869716-abb13b862661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNsaW0lMjB3b21hbiUyMG1vZGVzdCUyMGZhc2hpb258ZW58MXx8fHwxNzYwODc5OTEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Luxury',
    colors: ['#8B4513', '#A0522D', '#CD853F', '#DEB887'],
    isNew: true,
  },
  {
    id: 3,
    name: 'Chiffon Dream Hijab',
    price: 2489,
    originalPrice: 3319,
    image: 'https://images.unsplash.com/photo-1712215150388-0c61e8b60a1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwZmFzaGlvbiUyMGhpamFifGVufDF8fHx8MTc2MDg3OTkxMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Everyday',
    colors: ['#4A5568', '#718096', '#A0AEC0'],
    isBestSeller: true,
  },
  {
    id: 4,
    name: 'Evening Grace Hijab',
    price: 3734,
    image: 'https://images.unsplash.com/photo-1729200688422-e4ffe8ac73a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlc3QlMjBmYXNoaW9uJTIwYmxhY2t8ZW58MXx8fHwxNzYwODc5OTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Premium Collection',
    colors: ['#000000', '#1C1C1C', '#2F4F4F'],
    isNew: true,
  },
  {
    id: 5,
    name: 'Cotton Comfort Hijab',
    price: 1659,
    originalPrice: 2489,
    image: 'https://images.unsplash.com/photo-1693382288218-2ce85aa26974?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkc2NhcmYlMjBmYXNoaW9ufGVufDF8fHx8MTc2MDg3OTkxM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Everyday',
    colors: ['#F5DEB3', '#DEB887', '#D2B48C', '#BC8F8F', '#CD853F'],
    isBestSeller: true,
  },
  {
    id: 6,
    name: 'Printed Paradise Hijab',
    price: 2738,
    image: 'https://images.unsplash.com/photo-1640746942093-cec8e647596d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwZmFicmljJTIwY29sb3JmdWx8ZW58MXx8fHwxNzYwODc5OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Printed',
    colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'],
    isNew: true,
  },
  {
    id: 7,
    name: 'Jersey Essential Hijab',
    price: 1908,
    image: 'https://images.unsplash.com/photo-1668415397319-2e24cdb438ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWphYiUyMGZhc2hpb24lMjB3b21hbnxlbnwxfHx8fDE3NjA4Nzk5MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Everyday',
    colors: ['#2C3E50', '#34495E', '#7F8C8D'],
  },
  {
    id: 8,
    name: 'Luxe Satin Hijab',
    price: 4149,
    originalPrice: 5809,
    image: 'https://images.unsplash.com/photo-1673908869716-abb13b862661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNsaW0lMjB3b21hbiUyMG1vZGVzdCUyMGZhc2hpb258ZW58MXx8fHwxNzYwODc5OTEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Luxury',
    colors: ['#8B008B', '#9932CC', '#BA55D3', '#DA70D6'],
    isBestSeller: true,
  },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentView, setCurrentView] = useState<'store' | 'admin' | 'offers' | 'deal-of-day' | 'new-arrivals' | 'gift-hampers' | 'custom-design' | 'product-detail' | 'login' | 'user-account' | 'order-confirmation' | 'customer-details' | 'product-edit' | 'checkout'>('store');
  const [storeProducts, setStoreProducts] = useState<Product[]>(products);
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string; role: 'user' | 'admin' } | null>(null);
  const [currentOrderId, setCurrentOrderId] = useState<string>(''); // Add state for current order ID
  const [productToEdit, setProductToEdit] = useState<string | null>(null); // Add state for product to edit
  const [editingProductData, setEditingProductData] = useState<any>(null); // Add state for editing product data

  // Fetch products from backend on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('current_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        
        // Check URL hash to determine where user should be
        const currentHash = window.location.hash;
        
        // Only auto-route to admin if they're on the admin hash
        if (user.role === 'admin' && currentHash === '#admin') {
          setCurrentView('admin');
        } else if (currentHash === '#admin' && user.role !== 'admin') {
          // Non-admin trying to access admin, redirect to store
          setCurrentView('store');
          window.location.hash = '';
        } else {
          // Stay on current view (default is 'store')
          setCurrentView('store');
        }
      } catch (error) {
        console.error('Error loading user from localStorage:', error);
        localStorage.removeItem('current_user');
      }
    }
  }, []);

  const fetchProducts = async () => {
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
        if (data.success && data.products.length > 0) {
          // Use backend products if available, otherwise use default mock products
          setStoreProducts(data.products);
        }
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      // Continue with default products if fetch fails
    }
  };

  const categories = ['All', ...Array.from(new Set(storeProducts.map(p => p.category))) as string[]];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return storeProducts;
    return storeProducts.filter(p => p.category === selectedCategory);
  }, [selectedCategory, storeProducts]);

  const handleAddToCart = (product: Product, quantity: number = 1, color?: string) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      
      if (existingItem) {
        toast.success('Updated cart', {
          description: `${product.name} quantity updated`,
        });
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      toast.success('Added to cart', {
        description: `${product.name} has been added to your cart`,
      });

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
          color: color || (product.colors && product.colors.length > 0 ? product.colors[0] : undefined),
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: number | string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }
    
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number | string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.info('Item removed', {
      description: 'Item has been removed from your cart',
    });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Handle user login/logout
  const handleUserLogin = (user: { email: string; name: string; role: 'user' | 'admin' }) => {
    setCurrentUser(user);
    localStorage.setItem('current_user', JSON.stringify(user));
    
    // Route based on role
    if (user.role === 'admin') {
      setCurrentView('admin');
      window.location.hash = 'admin';
    } else {
      setCurrentView('user-account');
      window.location.hash = '';
    }
  };

  const handleUserLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('current_user');
    setCurrentView('store');
    window.location.hash = '';
    toast.success('Logged out successfully');
  };

  const handleAdminAccess = () => {
    // Redirect to login page for unified login
    handleNavigation('/login');
  };

  const handleNavigation = (page: string) => {
    if (page === '/offers') setCurrentView('offers');
    else if (page === '/deal-of-day') setCurrentView('deal-of-day');
    else if (page === '/new-arrivals') setCurrentView('new-arrivals');
    else if (page === '/gift-hampers') setCurrentView('gift-hampers');
    else if (page === '/custom-design') setCurrentView('custom-design');
    else if (page === '/login') setCurrentView('login');
    else if (page === '/admin') {
      // Navigate to admin dashboard
      setCurrentView('admin');
      window.location.hash = 'admin';
    }
    else if (page === '/my-account') {
      if (currentUser) {
        setCurrentView('user-account');
      } else {
        setCurrentView('login');
      }
    }
    else {
      setCurrentView('store');
      setSelectedProduct(null);
    }
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo(0, 0);
  };

  const handleNavigateNextProduct = () => {
    if (!selectedProduct) return;
    const currentIndex = storeProducts.findIndex(p => p.id === selectedProduct.id);
    const nextIndex = (currentIndex + 1) % storeProducts.length;
    setSelectedProduct(storeProducts[nextIndex]);
    window.scrollTo(0, 0);
  };

  const handleNavigatePreviousProduct = () => {
    if (!selectedProduct) return;
    const currentIndex = storeProducts.findIndex(p => p.id === selectedProduct.id);
    const prevIndex = (currentIndex - 1 + storeProducts.length) % storeProducts.length;
    setSelectedProduct(storeProducts[prevIndex]);
    window.scrollTo(0, 0);
  };

  // Handle checkout - navigate to new checkout flow
  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentView('checkout');
  };

  // Handle order confirmed - navigate to order confirmation page
  const handleOrderConfirmed = (orderId: string) => {
    setCurrentOrderId(orderId);
    setCurrentView('order-confirmation');
    setCartItems([]); // Clear cart after successful order
  };

  // Handle back to store from order confirmation
  const handleBackToStore = () => {
    setCurrentView('store');
    window.scrollTo(0, 0);
  };

  // Handle back to cart from customer details
  const handleBackToCart = () => {
    setCurrentView('store');
    setIsCartOpen(true);
  };

  // If viewing admin panel, show admin page (with access control)
  if (currentView === 'admin') {
    // Check if user is admin
    if (!currentUser || currentUser.role !== 'admin') {
      // Redirect unauthorized users
      setTimeout(() => {
        toast.error('Access Denied: Admin privileges required');
        setCurrentView('login');
        window.location.hash = '';
      }, 0);
    }
    
    return (
      <>
        <AdminPage 
          onViewStore={() => {
            setCurrentView('store');
            window.location.hash = '';
          }}
          onLogout={handleUserLogout}
          onEditProduct={(productId) => {
            console.log('App onEditProduct called with productId:', productId);
            console.log('Type of productId:', typeof productId);
            console.log('ProductId length:', productId.length);
            // Store the product ID to be edited
            setProductToEdit(productId);
            
            // Fetch the product data with retry mechanism
            const fetchProduct = async () => {
              try {
                // First, let's try to fetch all products to see what IDs exist
                console.log('Fetching all products to check available IDs...');
                const allProductsResponse = await fetch(
                  `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/products`,
                  {
                    headers: {
                      'Authorization': `Bearer ${publicAnonKey}`,
                    },
                  }
                );
                
                let allProducts = [];
                if (allProductsResponse.ok) {
                  const allProductsData = await allProductsResponse.json();
                  console.log('All products response:', allProductsData);
                  if (allProductsData.success && allProductsData.products) {
                    allProducts = allProductsData.products;
                    console.log('Available product IDs:', allProducts.map((p: any) => p.id));
                  }
                }
                
                // Now try to fetch the specific product
                const url = `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/products/${productId}`;
                console.log('Fetching product from URL:', url);
                
                const response = await fetch(url, {
                  headers: {
                    'Authorization': `Bearer ${publicAnonKey}`,
                  },
                });
                
                console.log('Product fetch response status:', response.status);
                console.log('Product fetch response headers:', [...response.headers.entries()]);
                
                if (!response.ok) {
                  // If direct fetch fails, try to find the product in the list
                  console.log('Direct fetch failed, trying to find product in list...');
                  const productFromList = allProducts.find((p: any) => p.id === productId);
                  if (productFromList) {
                    console.log('Found product in list:', productFromList);
                    setEditingProductData(productFromList);
                    setCurrentView('product-edit');
                    return;
                  }
                  throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                console.log('Product fetch response data:', data);
                
                if (data.success) {
                  console.log('Product data fetched:', data.product);
                  setEditingProductData(data.product);
                  setCurrentView('product-edit');
                } else {
                  // If API returns success=false, try to find in list
                  console.log('API returned success=false, trying to find product in list...');
                  const productFromList = allProducts.find((p: any) => p.id === productId);
                  if (productFromList) {
                    console.log('Found product in list:', productFromList);
                    setEditingProductData(productFromList);
                    setCurrentView('product-edit');
                    return;
                  }
                  throw new Error(data.message || 'Failed to fetch product data');
                }
              } catch (error) {
                console.error('Error fetching product:', error);
                toast.error('Failed to load product data: ' + error.message);
              }
            };
            
            fetchProduct();
          }}
        />
        <Toaster />
      </>
    );
  }

  // Render product edit page
  if (currentView === 'product-edit') {
    return (
      <>
        <div className="min-h-screen flex flex-col">
          <Header 
            cartItemCount={totalItems}
            onCartClick={() => setIsCartOpen(true)}
            onAdminClick={handleAdminAccess}
            onNavigate={handleNavigation}
            onUserLoginClick={() => handleNavigation('/login')}
            currentUser={currentUser}
          />
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold">Edit Detail</h1>
              <button 
                onClick={() => setCurrentView('admin')}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
              >
                Back to Admin
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              {editingProductData ? (
                <ProductFormPage 
                  product={editingProductData}
                  onBack={() => setCurrentView('admin')}
                  onSave={() => {
                    setCurrentView('admin');
                    // Dispatch event to refresh products
                    window.dispatchEvent(new Event('refresh-products'));
                    toast.success('Product updated successfully');
                  }}
                />
              ) : (
                <div>
                  <p>Loading product data...</p>
                  <button 
                    onClick={() => setCurrentView('admin')}
                    className="mt-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                  >
                    Back to Admin
                  </button>
                </div>
              )}
            </div>
          </div>
          <Footer />
        </div>
        <Toaster />
      </>
    );
  }

  // Render customer details page
  if (currentView === 'customer-details') {
    return (
      <>
        <CustomerDetailsPage
          cartItems={cartItems}
          currentUser={currentUser ? { email: currentUser.email, name: currentUser.name } : null}
          onBackToCart={handleBackToCart}
          onOrderConfirmed={handleOrderConfirmed}
        />
        <Toaster />
      </>
    );
  }

  // Render checkout page
  if (currentView === 'checkout') {
    return (
      <>
        <CheckoutPage
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onBackToStore={handleBackToStore}
          currentUser={currentUser} // Pass currentUser to CheckoutPage
        />
        <Toaster />
      </>
    );
  }

  // Render order confirmation page
  if (currentView === 'order-confirmation') {
    return (
      <>
        <OrderConfirmationPage 
          orderId={currentOrderId}
          onBackToStore={handleBackToStore}
        />
        <Toaster />
      </>
    );
  }

  // Render product detail page
  if (currentView === 'product-detail' && selectedProduct) {
    return (
      <>
        <ProductDetailPage
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onClose={() => handleNavigation('/')}
          onNavigateNext={handleNavigateNextProduct}
          onNavigatePrevious={handleNavigatePreviousProduct}
          allProducts={storeProducts}
        />
        <ShoppingCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <Toaster />
      </>
    );
  }

  // Render user account page
  if (currentView === 'user-account' && currentUser) {
    return (
      <>
        <UserAccountPage
          user={currentUser}
          onLogout={handleUserLogout}
          onNavigate={handleNavigation}
          cartItemCount={totalItems}
          onCartClick={() => setIsCartOpen(true)}
          onAdminClick={handleAdminAccess}
          onUserLoginClick={() => handleNavigation('/login')}
        />
        <ShoppingCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <Toaster />
      </>
    );
  }

  // Render different pages based on current view
  if (currentView === 'login') {
    return (
      <>
        <LoginPage 
          onLoginSuccess={handleUserLogin}
          onBack={() => handleNavigation('/')}
        />
        <Toaster />
      </>
    );
  }

  if (currentView === 'offers') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header 
          cartItemCount={totalItems}
          onCartClick={() => setIsCartOpen(true)}
          onAdminClick={handleAdminAccess}
          onNavigate={handleNavigation}
          onUserLoginClick={() => handleNavigation('/login')}
          currentUser={currentUser}
        />
        <OffersPage 
          onProductClick={handleProductClick}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          cartItems={cartItems}
          onCartClick={() => setIsCartOpen(true)}
        />
        <Footer />
        <ShoppingCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <Toaster />
      </div>
    );
  }

  if (currentView === 'deal-of-day') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header 
          cartItemCount={totalItems}
          onCartClick={() => setIsCartOpen(true)}
          onAdminClick={handleAdminAccess}
          onNavigate={handleNavigation}
          onUserLoginClick={() => handleNavigation('/login')}
          currentUser={currentUser}
        />
        <DealOfDayPage 
          onProductClick={handleProductClick}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          cartItems={cartItems}
          onCartClick={() => setIsCartOpen(true)}
        />
        <Footer />
        <ShoppingCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <Toaster />
      </div>
    );
  }

  if (currentView === 'new-arrivals') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header 
          cartItemCount={totalItems}
          onCartClick={() => setIsCartOpen(true)}
          onAdminClick={handleAdminAccess}
          onNavigate={handleNavigation}
          onUserLoginClick={() => handleNavigation('/login')}
          currentUser={currentUser}
        />
        <NewArrivalsPage 
          onProductClick={handleProductClick}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          cartItems={cartItems}
          onCartClick={() => setIsCartOpen(true)}
        />
        <Footer />
        <ShoppingCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <Toaster />
      </div>
    );
  }

  if (currentView === 'gift-hampers') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header 
          cartItemCount={totalItems}
          onCartClick={() => setIsCartOpen(true)}
          onAdminClick={handleAdminAccess}
          onNavigate={handleNavigation}
          onUserLoginClick={() => handleNavigation('/login')}
          currentUser={currentUser}
        />
        <GiftHampersPage 
          onAddToCart={(item) => {
            setCartItems((prev) => {
              const existing = prev.find((i) => i.id === item.id);
              if (existing) {
                return prev.map((i) =>
                  i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
              }
              return [...prev, item];
            });
            toast.success('Added to cart', { description: `${item.name} added to your cart` });
          }}
        />
        <Footer />
        <ShoppingCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <Toaster />
      </div>
    );
  }

  if (currentView === 'custom-design') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header 
          cartItemCount={totalItems}
          onCartClick={() => setIsCartOpen(true)}
          onAdminClick={handleAdminAccess}
          onNavigate={handleNavigation}
          onUserLoginClick={() => handleNavigation('/login')}
          currentUser={currentUser}
        />
        <CustomDesignPage />
        <Footer />
        <ShoppingCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <Toaster />
      </div>
    );
  }

  // Store view (home page)
  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartItemCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
        onAdminClick={handleAdminAccess}
        onNavigate={handleNavigation}
        onUserLoginClick={() => handleNavigation('/login')}
        currentUser={currentUser}
      />

      <Hero />

      <main className="flex-1">
        {/* Category Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h2 className="text-4xl mb-3">Shop Our Collection</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our curated selection of premium hijabs, crafted with the finest materials 
              for timeless elegance and everyday comfort.
            </p>
          </div>

          <div className="mb-8">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                product={product}
                onAddToCart={(product) => handleAddToCart(product, 1)}
                onProductClick={handleProductClick}
                isInCart={cartItems.some(item => item.id === product.id)}
                onGoToCart={() => setIsCartOpen(true)}
              />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl mb-2">Premium Quality</h3>
                <p className="text-gray-600">
                  Made with the finest materials for lasting comfort and style
                </p>
              </div>

              <div>
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl mb-2">Free Shipping</h3>
                <p className="text-gray-600">
                  Free shipping on all orders over ₹798
                </p>
              </div>

              <div>
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </div>
                <h3 className="text-xl mb-2">Easy Returns</h3>
                <p className="text-gray-600">
                  30-day hassle-free returns on all items
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Shopping Cart Drawer */}
      <ShoppingCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <Toaster />
    </div>
  );
}

interface CheckoutPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number | string, quantity: number) => void;
  onRemoveItem: (id: number | string) => void;
  onBackToStore: () => void;
  currentUser: { email: string; name: string; role: 'user' | 'admin' } | null; // Add currentUser prop
}
