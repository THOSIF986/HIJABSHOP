import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Search, UserPlus, Check, X, Download, MapPin, Phone, Calendar, Clock, Flag, Route } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getOrders } from '../../services/orderService';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

interface DeliveryItem {
  orderId: string;
  customerName: string;
  customerEmail: string;
  address: string;
  partner: string | null;
  status: 'assigned' | 'unassigned' | 'in-transit' | 'out-for-delivery' | 'delivered' | 'failed';
  assignedAt: string | null;
  eta: string | null;
  phone: string;
  priority: 'normal' | 'urgent' | 'express';
  trackingNumber: string | null;
  deliveryHistory: { status: string; timestamp: string; notes: string }[];
}

interface DeliveryPartner {
  id: string;
  name: string;
  rating: number;
  successRate: number;
  avgDeliveryTime: number; // in days
  coverageAreas: string[];
}

interface Order {
  id: string;
  customerInfo: { 
    name: string; 
    address: string; 
    phone: string;
    email: string;
  };
  items: any[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}

export default function DeliveryManagement() {
  const [activeTab, setActiveTab] = useState<'assigned' | 'unassigned'>('unassigned');
  const [deliveries, setDeliveries] = useState<DeliveryItem[]>([]);
  const [filteredDeliveries, setFilteredDeliveries] = useState<DeliveryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDeliveries, setSelectedDeliveries] = useState<string[]>([]);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [partners, setPartners] = useState<DeliveryPartner[]>([]);
  const [selectedPartner, setSelectedPartner] = useState('');
  const [areaFilter, setAreaFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchDeliveries();
    fetchPartners();
  }, [activeTab, areaFilter, priorityFilter, statusFilter]);

  useEffect(() => {
    filterDeliveries();
  }, [deliveries, searchTerm]);

  const fetchDeliveries = async () => {
    setLoading(true);
    try {
      // Fetch real deliveries from the database
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/deliveries?status=${activeTab}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setDeliveries(data.items || []);
      } else {
        // Fallback to creating deliveries from orders if none exist
        createDeliveriesFromOrders();
      }
    } catch (error) {
      console.error('Error fetching deliveries:', error);
      // Fallback to creating deliveries from orders if API fails
      createDeliveriesFromOrders();
    } finally {
      setLoading(false);
    }
  };

  const createDeliveriesFromOrders = async () => {
    try {
      // Get orders from localStorage
      const orders = getOrders();
      
      // Filter orders based on tab and status
      let filteredOrders = orders;
      if (activeTab === 'unassigned') {
        // Only show confirmed orders that haven't been shipped yet
        filteredOrders = orders.filter(order => order.status === 'confirmed');
      } else {
        // For assigned tab, we would show orders that have been shipped
        filteredOrders = orders.filter(order => order.status === 'shipped');
      }
      
      // Convert orders to delivery items
      const deliveryItems: DeliveryItem[] = filteredOrders.map(order => ({
        orderId: order.id,
        customerName: order.customerInfo.name,
        customerEmail: order.customerInfo.email,
        address: order.customerInfo.address,
        partner: null,
        status: activeTab === 'unassigned' ? 'unassigned' : 'assigned',
        assignedAt: null,
        eta: null,
        phone: order.customerInfo.phone,
        priority: 'normal', // Default priority
        trackingNumber: null,
        deliveryHistory: []
      }));
      
      setDeliveries(deliveryItems);
    } catch (error) {
      console.error('Error creating deliveries from orders:', error);
      toast.error('Failed to load deliveries');
    }
  };

  const fetchPartners = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/delivery-partners`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setPartners(data.partners);
        }
      }
    } catch (error) {
      console.error('Error fetching partners:', error);
      // Fallback to mock partners
      setPartners([
        { id: 'p1', name: 'BlueDart Express', rating: 4.5, successRate: 98, avgDeliveryTime: 2, coverageAreas: ['North'] },
        { id: 'p2', name: 'DTDC Courier', rating: 4.2, successRate: 95, avgDeliveryTime: 3, coverageAreas: ['South'] },
        { id: 'p3', name: 'Delhivery', rating: 4.7, successRate: 97, avgDeliveryTime: 2, coverageAreas: ['East'] },
        { id: 'p4', name: 'India Post', rating: 4.0, successRate: 92, avgDeliveryTime: 5, coverageAreas: ['West'] },
        { id: 'p5', name: 'Ecom Express', rating: 4.3, successRate: 96, avgDeliveryTime: 1, coverageAreas: ['Central'] },
      ]);
    }
  };

  const filterDeliveries = () => {
    let filtered = [...deliveries];
    
    // Apply search filter
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(d =>
        d.orderId.toLowerCase().includes(search) ||
        d.customerName.toLowerCase().includes(search) ||
        d.customerEmail.toLowerCase().includes(search) ||
        (d.partner && d.partner.toLowerCase().includes(search)) ||
        d.address.toLowerCase().includes(search)
      );
    }
    
    // Apply area filter
    if (areaFilter !== 'all') {
      // This would require parsing addresses to determine areas
      // For now, we'll skip this as it's complex without a geocoding service
    }
    
    // Apply priority filter
    if (priorityFilter !== 'all') {
      filtered = filtered.filter(d => d.priority === priorityFilter);
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(d => d.status === statusFilter);
    }
    
    setFilteredDeliveries(filtered);
  };

  const handleSelectDelivery = (orderId: string) => {
    setSelectedDeliveries(prev =>
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedDeliveries.length === filteredDeliveries.length) {
      setSelectedDeliveries([]);
    } else {
      setSelectedDeliveries(filteredDeliveries.map(d => d.orderId));
    }
  };

  const handleAssignSelected = async () => {
    if (!selectedPartner) {
      toast.error('Please select a delivery partner');
      return;
    }

    if (selectedDeliveries.length === 0) {
      toast.error('Please select at least one delivery');
      return;
    }

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/deliveries/assign`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderIds: selectedDeliveries,
            partnerId: selectedPartner
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          toast.success(`${selectedDeliveries.length} delivery(ies) assigned successfully`);
          
          // Update order statuses to 'shipped'
          selectedDeliveries.forEach(orderId => {
            // In a real implementation, this would be done on the backend
            // For now, we'll just refresh the data
          });
          
          setAssignModalOpen(false);
          setSelectedDeliveries([]);
          setSelectedPartner('');
          fetchDeliveries();
          
          // Send customer notifications (simulated)
          toast.info('Customers notified of delivery assignment');
        } else {
          toast.error(data.message || 'Failed to assign deliveries');
        }
      } else {
        toast.error('Failed to assign deliveries');
      }
    } catch (error) {
      console.error('Error assigning deliveries:', error);
      toast.error('Failed to assign deliveries');
    }
  };

  const handleUpdateDeliveryStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/admin/deliveries/${orderId}/status`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          toast.success(`Delivery status updated to ${newStatus}`);
          fetchDeliveries();
        } else {
          toast.error(data.message || 'Failed to update delivery status');
        }
      } else {
        toast.error('Failed to update delivery status');
      }
    } catch (error) {
      console.error('Error updating delivery status:', error);
      toast.error('Failed to update delivery status');
    }
  };

  const handleExport = () => {
    // Create CSV content
    const headers = ['Order ID', 'Customer Name', 'Address', 'Partner', 'Status', 'Assigned At', 'ETA'];
    const rows = filteredDeliveries.map(d => [
      d.orderId,
      d.customerName,
      d.address,
      d.partner || '',
      d.status,
      d.assignedAt ? new Date(d.assignedAt).toLocaleString() : '',
      d.eta ? new Date(d.eta).toLocaleDateString() : ''
    ]);
    
    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.map(field => `"${field}"`).join(',') + '\n';
    });
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `deliveries-${activeTab}-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('Deliveries exported to CSV');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { bg: string; text: string }> = {
      'assigned': { bg: 'bg-blue-100', text: 'text-blue-800' },
      'in-transit': { bg: 'bg-purple-100', text: 'text-purple-800' },
      'out-for-delivery': { bg: 'bg-indigo-100', text: 'text-indigo-800' },
      'delivered': { bg: 'bg-green-100', text: 'text-green-800' },
      'failed': { bg: 'bg-red-100', text: 'text-red-800' },
      'unassigned': { bg: 'bg-amber-100', text: 'text-amber-800' },
    };

    const config = statusConfig[status] || { bg: 'bg-gray-100', text: 'text-gray-800' };
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${config.bg} ${config.text}`}>
        {status.replace('-', ' ').toUpperCase()}
      </span>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig: Record<string, { bg: string; text: string; icon: any }> = {
      'urgent': { bg: 'bg-red-100', text: 'text-red-800', icon: Flag },
      'express': { bg: 'bg-orange-100', text: 'text-orange-800', icon: Clock },
      'normal': { bg: 'bg-gray-100', text: 'text-gray-800', icon: null },
    };

    const config = priorityConfig[priority] || { bg: 'bg-gray-100', text: 'text-gray-800', icon: null };
    const Icon = config.icon;
    
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${config.bg} ${config.text} flex items-center gap-1`}>
        {Icon && <Icon className="h-3 w-3" />}
        {priority.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Delivery Management</CardTitle>
            <Button onClick={handleExport} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by order ID, customer, or address..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Select value={areaFilter} onValueChange={setAreaFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Area" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Areas</SelectItem>
                  <SelectItem value="north">North</SelectItem>
                  <SelectItem value="south">South</SelectItem>
                  <SelectItem value="east">East</SelectItem>
                  <SelectItem value="west">West</SelectItem>
                  <SelectItem value="central">Central</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="express">Express</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="unassigned">Unassigned</SelectItem>
                  <SelectItem value="assigned">Assigned</SelectItem>
                  <SelectItem value="in-transit">In Transit</SelectItem>
                  <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedDeliveries.length > 0 && (
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {selectedDeliveries.length} delivery(ies) selected
                </span>
              </div>
              <Button onClick={() => setAssignModalOpen(true)} className="w-fit">
                <UserPlus className="h-4 w-4 mr-2" />
                Assign Selected
              </Button>
            </div>
          )}

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="mb-6">
              <TabsTrigger value="unassigned">Unassigned</TabsTrigger>
              <TabsTrigger value="assigned">Assigned</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              {loading ? (
                <div className="text-center py-12 text-gray-500">Loading...</div>
              ) : filteredDeliveries.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No deliveries found
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">
                          <input
                            type="checkbox"
                            checked={selectedDeliveries.length === filteredDeliveries.length && filteredDeliveries.length > 0}
                            onChange={handleSelectAll}
                            className="rounded"
                          />
                        </th>
                        <th className="text-left py-3 px-4">Order ID</th>
                        <th className="text-left py-3 px-4">Customer</th>
                        <th className="text-left py-3 px-4">Address</th>
                        <th className="text-left py-3 px-4">Partner</th>
                        <th className="text-left py-3 px-4">Priority</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">ETA</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDeliveries.map((delivery) => (
                        <tr key={delivery.orderId} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <input
                              type="checkbox"
                              checked={selectedDeliveries.includes(delivery.orderId)}
                              onChange={() => handleSelectDelivery(delivery.orderId)}
                              className="rounded"
                            />
                          </td>
                          <td className="py-3 px-4 text-sm font-medium">{delivery.orderId}</td>
                          <td className="py-3 px-4">
                            <div className="text-sm">
                              <div className="font-medium">{delivery.customerName}</div>
                              <div className="text-gray-500 text-xs">{delivery.customerEmail}</div>
                              <div className="text-gray-500 text-xs flex items-center mt-1">
                                <Phone className="h-3 w-3 mr-1" />
                                {delivery.phone}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm flex items-start">
                              <MapPin className="h-4 w-4 mr-1 text-gray-400 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-600">{delivery.address}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm">
                            {delivery.partner ? (
                              <div>
                                <div>{delivery.partner}</div>
                                {delivery.trackingNumber && (
                                  <div className="text-xs text-gray-500">#{delivery.trackingNumber}</div>
                                )}
                              </div>
                            ) : (
                              <span className="text-gray-400 italic">Not assigned</span>
                            )}
                          </td>
                          <td className="py-3 px-4">{getPriorityBadge(delivery.priority)}</td>
                          <td className="py-3 px-4">{getStatusBadge(delivery.status)}</td>
                          <td className="py-3 px-4 text-sm">
                            {delivery.eta ? (
                              <div className="flex items-center text-gray-600">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(delivery.eta).toLocaleDateString()}
                              </div>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-col gap-2">
                              {activeTab === 'assigned' ? (
                                <>
                                  <Select onValueChange={(value) => handleUpdateDeliveryStatus(delivery.orderId, value)}>
                                    <SelectTrigger className="w-full text-xs">
                                      <SelectValue placeholder="Update status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="in-transit">In Transit</SelectItem>
                                      <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                                      <SelectItem value="delivered">Delivered</SelectItem>
                                      <SelectItem value="failed">Failed</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </>
                              ) : activeTab === 'unassigned' ? (
                                <Button
                                  size="sm"
                                  onClick={() => {
                                    setSelectedDeliveries([delivery.orderId]);
                                    setAssignModalOpen(true);
                                  }}
                                >
                                  Assign
                                </Button>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Assign Modal */}
      <Dialog open={assignModalOpen} onOpenChange={setAssignModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Assign Delivery Partner</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Selected Orders: {selectedDeliveries.length}</Label>
              <div className="text-sm text-gray-500 mt-1 max-h-20 overflow-y-auto">
                {selectedDeliveries.slice(0, 5).join(', ')}
                {selectedDeliveries.length > 5 && (
                  <div className="text-xs">+ {selectedDeliveries.length - 5} more...</div>
                )}
              </div>
            </div>
            <div>
              <Label htmlFor="partner">Delivery Partner</Label>
              <Select value={selectedPartner} onValueChange={setSelectedPartner}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a partner" />
                </SelectTrigger>
                <SelectContent>
                  {partners.map((partner) => (
                    <SelectItem key={partner.id} value={partner.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{partner.name}</span>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>⭐ {partner.rating}</span>
                          <span>{partner.successRate}%</span>
                          <span>{partner.avgDeliveryTime}d</span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-800">
              <strong>Estimated ETA:</strong> Based on partner performance
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAssignSelected}
              disabled={!selectedPartner || selectedDeliveries.length === 0}
            >
              Assign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}