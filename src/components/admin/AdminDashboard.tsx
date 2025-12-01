import { Package, ShoppingCart, Users, DollarSign, Truck, PackageX, AlertCircle, Ban, RotateCcw, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useEffect, useState } from 'react';
import { getOrders } from '../../services/orderService';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  revenue: number;
  deliveryAssigned: number;
  deliveryUnassigned: number;
  complaints: {
    total: number;
    damaged: number;
    missing: number;
    other: number;
  };
  delayedOrders: number;
  cancelledOrders: number;
  returnPending: number;
  recentOrders: any[];
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: any;
  color: string;
  bgColor: string;
  trend?: number;
  onClick?: () => void;
  clickable?: boolean;
}

export default function AdminDashboard({ onFilterChange }: { onFilterChange?: (filter: string) => void }) {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    revenue: 0,
    deliveryAssigned: 0,
    deliveryUnassigned: 0,
    complaints: { total: 0, damaged: 0, missing: 0, other: 0 },
    delayedOrders: 0,
    cancelledOrders: 0,
    returnPending: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      // Fetch real data from the database
      const [productsResponse, customersResponse, deliveryResponse, complaintsResponse, issuesResponse] = await Promise.all([
        fetch(`https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/products`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/customers`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/deliveries`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/complaints`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/orders/issues`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        })
      ]);

      // Get order data from localStorage (real orders)
      const orders = getOrders();
      
      // Calculate order-based metrics
      const totalOrders = orders.length;
      const revenue = orders.reduce((sum, order) => sum + order.total, 0);
      
      // Count shipped orders for delivery assigned metric
      const deliveryAssigned = orders.filter(order => order.status === 'shipped').length;
      
      // Parse responses
      const productsData = productsResponse.ok ? await productsResponse.json() : { success: false, products: [] };
      const customersData = customersResponse.ok ? await customersResponse.json() : { success: false, customers: [] };
      const deliveryData = deliveryResponse.ok ? await deliveryResponse.json() : { items: [], total: 0 };
      const complaintsData = complaintsResponse.ok ? await complaintsResponse.json() : { items: [], total: 0 };
      const issuesData = issuesResponse.ok ? await issuesResponse.json() : { items: [], total: 0 };
      
      // Calculate delivery metrics
      const unassignedDeliveries = deliveryData.items ? deliveryData.items.filter((d: any) => d.status === 'unassigned').length : 0;
      
      // Calculate complaint metrics
      let damagedComplaints = 0, missingComplaints = 0, otherComplaints = 0;
      if (complaintsData.items) {
        complaintsData.items.forEach((c: any) => {
          if (c.type === 'damaged') damagedComplaints++;
          else if (c.type === 'missing') missingComplaints++;
          else otherComplaints++;
        });
      }
      
      // Calculate issue metrics
      let delayedOrders = 0, cancelledOrders = 0, returnPending = 0;
      if (issuesData.items) {
        issuesData.items.forEach((i: any) => {
          if (i.type === 'delayed') delayedOrders++;
          else if (i.type === 'cancelled') cancelledOrders++;
          else if (i.type === 'return-pending') returnPending++;
        });
      }
      
      // Update stats with real data only
      setStats({
        totalProducts: productsData.success ? productsData.products.length : 0,
        totalOrders,
        totalCustomers: customersData.success ? customersData.customers.length : 0,
        revenue,
        deliveryAssigned,
        deliveryUnassigned: unassignedDeliveries,
        complaints: {
          total: complaintsData.total || 0,
          damaged: damagedComplaints,
          missing: missingComplaints,
          other: otherComplaints
        },
        delayedOrders,
        cancelledOrders,
        returnPending,
        recentOrders: []
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Revenue',
      value: `₹${stats.revenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
    },
  ];

  const deliveryCards = [
    {
      title: 'Delivery Assigned',
      value: stats.deliveryAssigned,
      icon: Truck,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      clickable: true,
      onClick: () => onFilterChange?.('delivery'),
    },
    {
      title: 'Delivery Unassigned',
      value: stats.deliveryUnassigned,
      icon: PackageX,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      clickable: true,
      onClick: () => onFilterChange?.('delivery'),
    },
  ];

  const complaintCards = [
    {
      title: 'Total Complaints',
      value: stats.complaints.total,
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      clickable: true,
      onClick: () => onFilterChange?.('complaints'),
    },
    {
      title: 'Items Damaged',
      value: stats.complaints.damaged,
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      clickable: true,
      onClick: () => onFilterChange?.('complaints'),
    },
    {
      title: 'Items Missing',
      value: stats.complaints.missing,
      icon: AlertCircle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      clickable: true,
      onClick: () => onFilterChange?.('complaints'),
    },
  ];

  const issueCards = [
    {
      title: 'Delayed Orders',
      value: stats.delayedOrders,
      icon: AlertCircle,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      clickable: true,
      onClick: () => onFilterChange?.('order-issues'),
    },
    {
      title: 'Orders Cancelled',
      value: stats.cancelledOrders,
      icon: Ban,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      clickable: true,
      onClick: () => onFilterChange?.('order-issues'),
    },
    {
      title: 'Return Pending',
      value: stats.returnPending,
      icon: RotateCcw,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      clickable: true,
      onClick: () => onFilterChange?.('order-issues'),
    },
  ];

  const renderStatCard = (stat: any, index: number) => {
    const Icon = stat.icon;
    
    return (
      <Card 
        key={stat.title}
        className={stat.clickable ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}
        onClick={stat.onClick}
      >
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <Icon className={`h-6 w-6 ${stat.color}`} />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
          <p className="text-3xl font-semibold">{stat.value}</p>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Main Stats Grid */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map(renderStatCard)}
        </div>
      </div>

      {/* Delivery Stats */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Delivery Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {deliveryCards.map(renderStatCard)}
        </div>
      </div>

      {/* Complaints Stats */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Complaints</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {complaintCards.map(renderStatCard)}
        </div>
      </div>

      {/* Order Issues Stats */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Order Issues</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {issueCards.map(renderStatCard)}
        </div>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <p>Recent orders and activity will appear here</p>
            <p className="text-sm mt-2">Navigate to specific sections using the cards above</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}