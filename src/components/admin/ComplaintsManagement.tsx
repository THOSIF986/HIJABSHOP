import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Search, Eye, CheckCircle, Download, AlertCircle, Package, PackageX, FileQuestion } from 'lucide-react';
import { useState, useEffect } from 'react';
import { mockAdminApi } from '../../services/mockAdminApi';
import { toast } from 'sonner';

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

export default function ComplaintsManagement() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filteredComplaints, setFilteredComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [summary, setSummary] = useState({ total: 0, damaged: 0, missing: 0, other: 0 });

  useEffect(() => {
    fetchComplaints();
  }, []);

  useEffect(() => {
    filterComplaints();
  }, [complaints, searchTerm, filterType, filterStatus]);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const response = await mockAdminApi.getComplaints({});
      setComplaints(response.items);
      
      // Calculate summary
      const damaged = response.items.filter((c: Complaint) => c.type === 'damaged').length;
      const missing = response.items.filter((c: Complaint) => c.type === 'missing').length;
      const other = response.items.filter((c: Complaint) => c.type === 'other').length;
      
      setSummary({
        total: response.items.length,
        damaged,
        missing,
        other
      });
    } catch (error) {
      console.error('Error fetching complaints:', error);
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  const filterComplaints = () => {
    let filtered = [...complaints];

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(c => c.type === filterType);
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(c => c.status === filterStatus);
    }

    // Filter by search
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(c =>
        c.complaintId.toLowerCase().includes(search) ||
        c.orderId.toLowerCase().includes(search) ||
        c.customerName.toLowerCase().includes(search) ||
        c.customerEmail.toLowerCase().includes(search)
      );
    }

    setFilteredComplaints(filtered);
  };

  const handleViewDetails = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setDetailsModalOpen(true);
    setNewNote('');
  };

  const handleAddNote = async () => {
    if (!selectedComplaint || !newNote.trim()) return;

    try {
      await mockAdminApi.addComplaintNote(selectedComplaint.complaintId, newNote);
      toast.success('Note added successfully');
      setNewNote('');
      fetchComplaints();
      
      // Update selected complaint
      const updated = await mockAdminApi.getComplaints({ });
      const updatedComplaint = updated.items.find((c: Complaint) => c.complaintId === selectedComplaint.complaintId);
      if (updatedComplaint) {
        setSelectedComplaint(updatedComplaint);
      }
    } catch (error) {
      toast.error('Failed to add note');
    }
  };

  const handleUpdateStatus = async (status: 'open' | 'in-progress' | 'resolved') => {
    if (!selectedComplaint) return;

    try {
      await mockAdminApi.updateComplaintStatus(selectedComplaint.complaintId, status);
      toast.success(`Complaint marked as ${status}`);
      fetchComplaints();
      setDetailsModalOpen(false);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleResolve = async () => {
    if (!selectedComplaint) return;

    try {
      await mockAdminApi.resolveComplaint(selectedComplaint.complaintId, newNote || 'Resolved');
      toast.success('Complaint resolved successfully');
      fetchComplaints();
      setDetailsModalOpen(false);
    } catch (error) {
      toast.error('Failed to resolve complaint');
    }
  };

  const handleExport = () => {
    mockAdminApi.exportToCSV(filteredComplaints, 'complaints');
    toast.success('Complaints exported to CSV');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { bg: string; text: string }> = {
      'open': { bg: 'bg-red-100', text: 'text-red-800' },
      'in-progress': { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      'resolved': { bg: 'bg-green-100', text: 'text-green-800' },
    };

    const config = statusConfig[status] || { bg: 'bg-gray-100', text: 'text-gray-800' };
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${config.bg} ${config.text}`}>
        {status.replace('-', ' ').toUpperCase()}
      </span>
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'damaged':
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      case 'missing':
        return <PackageX className="h-4 w-4 text-red-600" />;
      default:
        return <FileQuestion className="h-4 w-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterType('all')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Complaints</p>
            <p className="text-3xl font-semibold">{summary.total}</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterType('damaged')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Package className="h-8 w-8 text-orange-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Items Damaged</p>
            <p className="text-3xl font-semibold">{summary.damaged}</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterType('missing')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <PackageX className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Items Missing</p>
            <p className="text-3xl font-semibold">{summary.missing}</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterType('other')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <FileQuestion className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Other Issues</p>
            <p className="text-3xl font-semibold">{summary.other}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Complaints Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Complaints Management</CardTitle>
            <Button onClick={handleExport} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters and Search */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search complaints..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-md border border-gray-300 px-3 py-2"
            >
              <option value="all">All Types</option>
              <option value="damaged">Damaged</option>
              <option value="missing">Missing</option>
              <option value="other">Other</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-md border border-gray-300 px-3 py-2"
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          {/* Table */}
          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading...</div>
          ) : filteredComplaints.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No complaints found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Complaint ID</th>
                    <th className="text-left py-3 px-4">Order ID</th>
                    <th className="text-left py-3 px-4">Customer</th>
                    <th className="text-left py-3 px-4">Type</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Created At</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredComplaints.map((complaint) => (
                    <tr key={complaint.complaintId} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium">{complaint.complaintId}</td>
                      <td className="py-3 px-4 text-sm">{complaint.orderId}</td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          <div className="font-medium">{complaint.customerName}</div>
                          <div className="text-gray-500 text-xs">{complaint.customerEmail}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(complaint.type)}
                          <span className="text-sm capitalize">{complaint.type}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">{getStatusBadge(complaint.status)}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(complaint.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleViewDetails(complaint)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Details Modal */}
      <Dialog open={detailsModalOpen} onOpenChange={setDetailsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Complaint Details - {selectedComplaint?.complaintId}</DialogTitle>
          </DialogHeader>
          {selectedComplaint && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Order ID</Label>
                  <p>{selectedComplaint.orderId}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Status</Label>
                  <div className="mt-1">{getStatusBadge(selectedComplaint.status)}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Customer</Label>
                  <p>{selectedComplaint.customerName}</p>
                  <p className="text-sm text-gray-500">{selectedComplaint.customerEmail}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Type</Label>
                  <div className="flex items-center gap-2 mt-1">
                    {getTypeIcon(selectedComplaint.type)}
                    <span className="capitalize">{selectedComplaint.type}</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-500">Customer Notes</Label>
                <p className="mt-1 p-3 bg-gray-50 rounded-md">{selectedComplaint.notes}</p>
              </div>

              {selectedComplaint.photos.length > 0 && (
                <div>
                  <Label className="text-sm font-medium text-gray-500">Photos</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {selectedComplaint.photos.map((photo, index) => (
                      <img
                        key={index}
                        src={photo}
                        alt={`Complaint photo ${index + 1}`}
                        className="rounded-md border"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <Label className="text-sm font-medium text-gray-500">Internal Notes</Label>
                <div className="mt-2 space-y-2">
                  {selectedComplaint.internalNotes.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">No internal notes yet</p>
                  ) : (
                    selectedComplaint.internalNotes.map((note, index) => (
                      <div key={index} className="p-2 bg-blue-50 rounded-md text-sm">
                        {note}
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="newNote">Add Internal Note</Label>
                <Textarea
                  id="newNote"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a note about this complaint..."
                  className="mt-1"
                  rows={3}
                />
                <Button onClick={handleAddNote} size="sm" className="mt-2">
                  Add Note
                </Button>
              </div>
            </div>
          )}
          <DialogFooter>
            <div className="flex gap-2 w-full justify-between">
              <Button variant="outline" onClick={() => setDetailsModalOpen(false)}>
                Close
              </Button>
              <div className="flex gap-2">
                {selectedComplaint?.status !== 'in-progress' && (
                  <Button
                    variant="outline"
                    onClick={() => handleUpdateStatus('in-progress')}
                  >
                    Mark In Progress
                  </Button>
                )}
                {selectedComplaint?.status !== 'resolved' && (
                  <Button onClick={handleResolve}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Resolve
                  </Button>
                )}
              </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
