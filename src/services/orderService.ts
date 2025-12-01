import { CartItem } from '../components/ShoppingCartDrawer';

export interface Order {
  id: string;
  customerInfo: { 
    name: string; 
    address: string; 
    phone: string;
    email: string;
  };
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}

// Generate a unique order ID
export const generateOrderId = (): string => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `ORD-${timestamp}-${random}`.toUpperCase();
};

// Save order to localStorage
export const saveOrder = (order: Order): void => {
  try {
    const orders = getOrders();
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
  } catch (error) {
    console.error('Error saving order:', error);
  }
};

// Get all orders from localStorage
export const getOrders = (): Order[] => {
  try {
    const orders = localStorage.getItem('orders');
    return orders ? JSON.parse(orders) : [];
  } catch (error) {
    console.error('Error getting orders:', error);
    return [];
  }
};

// Update order status
export const updateOrderStatus = (orderId: string, status: Order['status']): void => {
  try {
    const orders = getOrders();
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status } : order
    );
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
  } catch (error) {
    console.error('Error updating order status:', error);
  }
};

// Get order by ID
export const getOrderById = (orderId: string): Order | undefined => {
  try {
    const orders = getOrders();
    return orders.find(order => order.id === orderId);
  } catch (error) {
    console.error('Error getting order by ID:', error);
    return undefined;
  }
};