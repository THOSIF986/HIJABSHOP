import { useState, useEffect } from 'react';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import ProductsManagement from './admin/ProductsManagement';
import OrdersManagement from './admin/OrdersManagement';
import CustomersManagement from './admin/CustomersManagement';
import DeliveryManagement from './admin/DeliveryManagement';
import ComplaintsManagement from './admin/ComplaintsManagement';
import OrderIssuesManagement from './admin/OrderIssuesManagement';
import CustomDesignsManagement from './admin/CustomDesignsManagement';
import CouponsManagement from './admin/CouponsManagement';
import ReviewsManagement from './admin/ReviewsManagement';
import AnalyticsManagement from './admin/AnalyticsManagement';
import HeroImagesManagement from './admin/HeroImagesManagement';
import ProductFormPage from './admin/ProductFormPage';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner';

interface AdminPageProps {
  onViewStore: () => void;
  onLogout: () => void;
  onEditProduct?: (productId: string) => void;
}

export default function AdminPage({ onViewStore, onLogout, onEditProduct }: AdminPageProps) {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [productFormMode, setProductFormMode] = useState<'create' | 'edit' | null>(null);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  console.log('AdminPage rendered with onEditProduct:', !!onEditProduct);

  // Handle hash changes for navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      console.log('Hash changed to:', hash);
      
      if (hash === '#admin/products/new') {
        console.log('Navigating to new product form');
        setProductFormMode('create');
        setEditingProduct(null);
        // Keep products section active
        setActiveSection('products');
        console.log('ProductFormMode set to create, EditingProduct set to null');
      } else if (hash.startsWith('#admin/products/edit/')) {
        const productId = hash.replace('#admin/products/edit/', '');
        console.log('Navigating to edit product form for ID:', productId);
        fetchProduct(productId);
        setProductFormMode('edit');
        // Keep products section active
        setActiveSection('products');
      } else {
        console.log('Navigating to regular section:', hash);
        setProductFormMode(null);
        setEditingProduct(null);
        // Set active section based on hash
        if (hash.startsWith('#admin/')) {
          const section = hash.split('/')[1] || 'dashboard';
          console.log('Setting active section to:', section);
          setActiveSection(section);
        } else if (hash === '#admin') {
          setActiveSection('dashboard');
        }
      }
    };

    // Initial check
    handleHashChange();
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const fetchProduct = async (productId: string) => {
    console.log('Fetching product with ID:', productId);
    console.log('Type of productId:', typeof productId);
    console.log('ProductId length:', productId.length);
    try {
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
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Product fetch response data:', data);
      
      if (data.success) {
        // The API returns data.product, not data.products
        setEditingProduct(data.product);
      } else {
        throw new Error(data.message || 'Failed to fetch product data');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product data: ' + error.message);
    }
  };

  const handleLogout = () => {
    onLogout(); // Call the App-level logout function
  };

  const handleBackToProducts = () => {
    window.location.hash = '#admin/products';
    setProductFormMode(null);
    setEditingProduct(null);
  };

  const handleProductSaved = () => {
    handleBackToProducts();
    // Refresh products list
    window.dispatchEvent(new Event('refresh-products'));
  };

  const handleEditProductClick = (productId: string) => {
    console.log('handleEditProductClick called with productId:', productId);
    // If onEditProduct callback is provided, use it
    if (onEditProduct) {
      console.log('Calling onEditProduct callback with productId:', productId);
      onEditProduct(productId);
    } else {
      console.log('No onEditProduct callback provided, using fallback');
      // Fallback to hash-based navigation
      window.location.hash = `#admin/products/edit/${productId}`;
    }
  };

  const renderContent = () => {
    console.log('Rendering content, productFormMode:', productFormMode, 'editingProduct:', editingProduct);
    
    // Handle product form pages
    if (productFormMode === 'create') {
      console.log('Rendering ProductFormPage for create');
      return (
        <ProductFormPage
          onBack={handleBackToProducts}
          onSave={handleProductSaved}
        />
      );
    }
    
    if (productFormMode === 'edit' && editingProduct) {
      console.log('Rendering ProductFormPage for edit with product:', editingProduct);
      return (
        <ProductFormPage
          product={editingProduct}
          onBack={handleBackToProducts}
          onSave={handleProductSaved}
        />
      );
    }

    // Handle regular sections
    console.log('Rendering regular section:', activeSection);
    switch (activeSection) {
      case 'dashboard':
        return <AdminDashboard onFilterChange={setActiveSection} />;
      case 'products':
        console.log('Rendering ProductsManagement with onEditProduct callback');
        return <ProductsManagement onEditProduct={handleEditProductClick} />;
      case 'orders':
        return <OrdersManagement />;
      case 'customers':
        return <CustomersManagement />;
      case 'delivery':
        return <DeliveryManagement />;
      case 'complaints':
        return <ComplaintsManagement />;
      case 'order-issues':
        return <OrderIssuesManagement />;
      case 'custom-designs':
        return <CustomDesignsManagement />;
      case 'coupons':
        return <CouponsManagement />;
      case 'reviews':
        return <ReviewsManagement />;
      case 'analytics':
        return <AnalyticsManagement />;
      case 'hero-images':
        return <HeroImagesManagement />;
      default:
        return <AdminDashboard onFilterChange={setActiveSection} />;
    }
  };

  return (
    <AdminLayout
      activeSection={activeSection}
      onSectionChange={setActiveSection}
      onViewStore={onViewStore}
      onLogout={handleLogout}
    >
      {renderContent()}
    </AdminLayout>
  );
}