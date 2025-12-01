import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { AlertCircle, Ban, RotateCcw, Bell, Download, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { mockAdminApi } from '../../services/mockAdminApi';
import { toast } from 'sonner';

interface OrderIssue {
  orderId: string;
  customerName: string;
  customerEmail: string;
  reason: string;
  date: string;
  status: string;
  type: 'delayed' | 'cancelled' | 'return-pending';
}

export default function OrderIssuesManagement() {
  const [activeTab, setActiveTab] = useState<'delayed' | 'cancelled' | 'return-pending'>('delayed');
  const [issues, setIssues] = useState<OrderIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({
    delayed: 0,
    cancelled: 0,
    returnPending: 0,
  });

  useEffect(() => {
    fetchAllSummary();
  }, []);

  useEffect(() => {
    fetchIssues();
  }, [activeTab]);

  const fetchAllSummary = async () => {
    try {
      const [delayedRes, cancelledRes, returnRes] = await Promise.all([
        mockAdminApi.getOrderIssues({ type: 'delayed' }),
        mockAdminApi.getOrderIssues({ type: 'cancelled' }),
        mockAdminApi.getOrderIssues({ type: 'return-pending' }),
      ]);

      setSummary({
        delayed: delayedRes.total,
        cancelled: cancelledRes.total,
        returnPending: returnRes.total,
      });
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  };

  const fetchIssues = async () => {
    setLoading(true);
    try {
      const response = await mockAdminApi.getOrderIssues({ type: activeTab });
      setIssues(response.items);
    } catch (error) {
      console.error('Error fetching issues:', error);
      toast.error('Failed to load order issues');
    } finally {
      setLoading(false);
    }
  };

  const handleNotifyCustomer = (issue: OrderIssue) => {
    toast.success(`Notification sent to ${issue.customerName}`);
  };

  const handleEscalate = (issue: OrderIssue) => {
    toast.info(`Issue ${issue.orderId} escalated to management`);
  };

  const handleRefund = (issue: OrderIssue) => {
    toast.success(`Refund initiated for order ${issue.orderId}`);
  };

  const handleExport = () => {
    mockAdminApi.exportToCSV(issues, `order-issues-${activeTab}`);
    toast.success('Order issues exported to CSV');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { bg: string; text: string }> = {
      'pending': { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      'processing': { bg: 'bg-blue-100', text: 'text-blue-800' },
      'refunded': { bg: 'bg-green-100', text: 'text-green-800' },
      'rejected': { bg: 'bg-red-100', text: 'text-red-800' },
    };

    const config = statusConfig[status] || { bg: 'bg-gray-100', text: 'text-gray-800' };
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${config.bg} ${config.text}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => setActiveTab('delayed')}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="h-8 w-8 text-amber-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Delayed Orders</p>
            <p className="text-3xl font-semibold">{summary.delayed}</p>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => setActiveTab('cancelled')}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Ban className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Cancelled Orders</p>
            <p className="text-3xl font-semibold">{summary.cancelled}</p>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => setActiveTab('return-pending')}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <RotateCcw className="h-8 w-8 text-purple-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Return Pending</p>
            <p className="text-3xl font-semibold">{summary.returnPending}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Issues Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Order Issues Management</CardTitle>
            <Button onClick={handleExport} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="mb-6">
              <TabsTrigger value="delayed">
                <AlertCircle className="h-4 w-4 mr-2" />
                Delayed ({summary.delayed})
              </TabsTrigger>
              <TabsTrigger value="cancelled">
                <Ban className="h-4 w-4 mr-2" />
                Cancelled ({summary.cancelled})
              </TabsTrigger>
              <TabsTrigger value="return-pending">
                <RotateCcw className="h-4 w-4 mr-2" />
                Returns ({summary.returnPending})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              {loading ? (
                <div className="text-center py-12 text-gray-500">Loading...</div>
              ) : issues.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No {activeTab.replace('-', ' ')} orders found
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Order ID</th>
                        <th className="text-left py-3 px-4">Customer</th>
                        <th className="text-left py-3 px-4">Reason</th>
                        <th className="text-left py-3 px-4">Date</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {issues.map((issue) => (
                        <tr key={issue.orderId} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm font-medium">{issue.orderId}</td>
                          <td className="py-3 px-4">
                            <div className="text-sm">
                              <div className="font-medium">{issue.customerName}</div>
                              <div className="text-gray-500 text-xs">{issue.customerEmail}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {issue.reason}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {new Date(issue.date).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(issue.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleNotifyCustomer(issue)}
                                title="Notify customer"
                              >
                                <Mail className="h-4 w-4 text-blue-600" />
                              </Button>
                              {activeTab === 'delayed' && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleEscalate(issue)}
                                  title="Escalate"
                                >
                                  <Bell className="h-4 w-4 text-amber-600" />
                                </Button>
                              )}
                              {(activeTab === 'cancelled' || activeTab === 'return-pending') && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleRefund(issue)}
                                  title="Process refund"
                                >
                                  <RotateCcw className="h-4 w-4 text-green-600" />
                                </Button>
                              )}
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

      {/* Help Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-2 text-blue-900">Quick Actions Guide</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• <strong>Delayed Orders:</strong> Notify customers about delays or escalate to logistics team</li>
            <li>• <strong>Cancelled Orders:</strong> Process refunds and update inventory</li>
            <li>• <strong>Return Pending:</strong> Approve returns and initiate refund process</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
