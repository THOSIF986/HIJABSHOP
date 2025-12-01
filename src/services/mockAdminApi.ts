// Mock Admin API Service for Delivery, Complaints, and Order Issues
// This provides a complete mock backend for testing locally

import { getOrders } from './orderService';

interface DeliveryItem {
  orderId: string;
  customerName: string;
  customerEmail: string;
  address: string;
  partner: string | null;
  status: 'assigned' | 'unassigned' | 'in-transit' | 'delivered' | 'failed';
  assignedAt: string | null;
  eta: string | null;
  phone: string;
}

interface Complaint {
  complaintId: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  type: 'damaged' | 'missing' | 'other';
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: string;
  notes: string;
  internalNotes: string[];
  photos: string[];
}

interface OrderIssue {
  orderId: string;
  customerName: string;
  customerEmail: string;
  reason: string;
  date: string;
  status: string;
  type: 'delayed' | 'cancelled' | 'return-pending';
}

interface SummaryStats {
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

// Empty mock data storage - will be populated with real data
let deliveries: DeliveryItem[] = [];
let complaints: Complaint[] = [];
let orderIssues: OrderIssue[] = [];

const deliveryPartners = [
  { id: 'p1', name: 'BlueDart Express', rating: 4.5 },
  { id: 'p2', name: 'DTDC Courier', rating: 4.2 },
  { id: 'p3', name: 'Delhivery', rating: 4.7 },
  { id: 'p4', name: 'India Post', rating: 4.0 },
  { id: 'p5', name: 'Ecom Express', rating: 4.3 },
];

// Simulate network delay
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export const mockAdminApi = {
  // GET /api/admin/summary
  getSummary: async (): Promise<SummaryStats> => {
    await delay();
    
    // Get our localStorage orders
    const orders = getOrders();
    
    // Calculate order metrics
    const totalOrders = orders.length;
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    
    // Count shipped orders for delivery assigned metric
    const deliveryAssigned = orders.filter(order => order.status === 'shipped').length;
    
    const assignedCount = deliveries.filter(d => d.status === 'assigned' || d.status === 'in-transit').length;
    const unassignedCount = deliveries.filter(d => d.status === 'unassigned').length;
    
    const damagedCount = complaints.filter(c => c.type === 'damaged').length;
    const missingCount = complaints.filter(c => c.type === 'missing').length;
    const otherComplaints = complaints.filter(c => c.type === 'other').length;
    
    const delayedCount = orderIssues.filter(o => o.type === 'delayed').length;
    const cancelledCount = orderIssues.filter(o => o.type === 'cancelled').length;
    const returnPendingCount = orderIssues.filter(o => o.type === 'return-pending').length;
    
    return {
      totalProducts: 0, // Will be fetched from real API
      totalOrders,
      totalCustomers: 0, // Will be fetched from real API
      revenue,
      deliveryAssigned: deliveryAssigned + assignedCount, // Combine our data with mock data
      deliveryUnassigned: unassignedCount,
      complaints: {
        total: complaints.length,
        damaged: damagedCount,
        missing: missingCount,
        other: otherComplaints
      },
      delayedOrders: delayedCount,
      cancelledOrders: cancelledCount,
      returnPending: returnPendingCount,
      recentOrders: []
    };
  },

  // GET /api/admin/deliveries
  getDeliveries: async (params: {
    status?: 'assigned' | 'unassigned' | 'in-transit' | 'delivered' | 'failed';
    search?: string;
    page?: number;
    limit?: number;
  }) => {
    await delay();
    
    let filtered = [...deliveries];
    
    if (params.status) {
      if (params.status === 'assigned') {
        filtered = filtered.filter(d => d.status === 'assigned' || d.status === 'in-transit');
      } else {
        filtered = filtered.filter(d => d.status === params.status);
      }
    }
    
    if (params.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(d => 
        d.orderId.toLowerCase().includes(search) ||
        d.customerName.toLowerCase().includes(search) ||
        d.customerEmail.toLowerCase().includes(search) ||
        (d.partner && d.partner.toLowerCase().includes(search))
      );
    }
    
    const page = params.page || 1;
    const limit = params.limit || 10;
    const start = (page - 1) * limit;
    const end = start + limit;
    
    return {
      items: filtered.slice(start, end),
      total: filtered.length,
      page,
      limit
    };
  },

  // POST /api/admin/deliveries/assign
  assignDeliveries: async (orderIds: string[], partnerId: string) => {
    await delay();
    
    const partner = deliveryPartners.find(p => p.id === partnerId);
    if (!partner) {
      throw new Error('Partner not found');
    }
    
    orderIds.forEach(orderId => {
      const delivery = deliveries.find(d => d.orderId === orderId);
      if (delivery) {
        delivery.partner = partner.name;
        delivery.status = 'assigned';
        delivery.assignedAt = new Date().toISOString();
        delivery.eta = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
      }
    });
    
    return { success: true, message: `${orderIds.length} delivery(ies) assigned to ${partner.name}` };
  },

  // POST /api/admin/deliveries/mark-delivered
  markDelivered: async (orderId: string) => {
    await delay();
    
    const delivery = deliveries.find(d => d.orderId === orderId);
    if (delivery) {
      delivery.status = 'delivered';
    }
    
    return { success: true };
  },

  // POST /api/admin/deliveries/mark-failed
  markFailed: async (orderId: string) => {
    await delay();
    
    const delivery = deliveries.find(d => d.orderId === orderId);
    if (delivery) {
      delivery.status = 'failed';
    }
    
    return { success: true };
  },

  // GET /api/admin/delivery-partners
  getDeliveryPartners: async () => {
    await delay();
    return deliveryPartners;
  },

  // GET /api/admin/complaints
  getComplaints: async (params: {
    status?: string;
    type?: string;
    page?: number;
    limit?: number;
  }) => {
    await delay();
    
    let filtered = [...complaints];
    
    if (params.status) {
      filtered = filtered.filter(c => c.status === params.status);
    }
    
    if (params.type) {
      filtered = filtered.filter(c => c.type === params.type);
    }
    
    const page = params.page || 1;
    const limit = params.limit || 10;
    const start = (page - 1) * limit;
    const end = start + limit;
    
    return {
      items: filtered.slice(start, end),
      total: filtered.length,
      page,
      limit
    };
  },

  // POST /api/admin/complaints/:id/resolve
  resolveComplaint: async (complaintId: string, notes: string) => {
    await delay();
    
    const complaint = complaints.find(c => c.complaintId === complaintId);
    if (complaint) {
      complaint.status = 'resolved';
      if (notes) {
        complaint.internalNotes.push(`${notes} - ${new Date().toLocaleDateString()}`);
      }
    }
    
    return { success: true };
  },

  // POST /api/admin/complaints/:id/add-note
  addComplaintNote: async (complaintId: string, note: string) => {
    await delay();
    
    const complaint = complaints.find(c => c.complaintId === complaintId);
    if (complaint) {
      complaint.internalNotes.push(`${note} - ${new Date().toLocaleDateString()}`);
    }
    
    return { success: true };
  },

  // POST /api/admin/complaints/:id/update-status
  updateComplaintStatus: async (complaintId: string, status: 'open' | 'in-progress' | 'resolved') => {
    await delay();
    
    const complaint = complaints.find(c => c.complaintId === complaintId);
    if (complaint) {
      complaint.status = status;
    }
    
    return { success: true };
  },

  // GET /api/admin/orders/issues
  getOrderIssues: async (params: {
    type?: 'delayed' | 'cancelled' | 'return-pending';
    page?: number;
    limit?: number;
  }) => {
    await delay();
    
    let filtered = [...orderIssues];
    
    if (params.type) {
      filtered = filtered.filter(o => o.type === params.type);
    }
    
    const page = params.page || 1;
    const limit = params.limit || 10;
    const start = (page - 1) * limit;
    const end = start + limit;
    
    return {
      items: filtered.slice(start, end),
      total: filtered.length,
      page,
      limit
    };
  },

  // Export utilities
  exportToCSV: (data: any[], filename: string) => {
    // Simple CSV export simulation
    console.log(`Exporting ${data.length} rows to ${filename}.csv`);
    return { success: true, message: `Exported ${data.length} rows` };
  }
};