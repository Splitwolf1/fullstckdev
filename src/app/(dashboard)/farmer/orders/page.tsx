'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  Search,
  Filter,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Package,
  DollarSign,
  Calendar,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

// Mock data for orders
const mockOrders = [
  {
    id: 'ORD-001',
    restaurantName: 'Fresh Bistro',
    contact: { phone: '(555) 123-4567', email: 'orders@freshbistro.com' },
    location: '123 Main St, Portland, OR',
    items: [
      { name: 'Organic Tomatoes', quantity: 15, unit: 'lbs', price: 4.5 },
      { name: 'Fresh Lettuce', quantity: 10, unit: 'lbs', price: 3.2 },
    ],
    total: 99.50,
    status: 'pending',
    pickupDate: '2025-11-06',
    pickupTime: '8:00 AM - 10:00 AM',
    specialInstructions: 'Please ensure tomatoes are vine-ripened',
    createdAt: '2025-11-05 09:30 AM',
  },
  {
    id: 'ORD-002',
    restaurantName: 'Green Leaf Restaurant',
    contact: { phone: '(555) 234-5678', email: 'procurement@greenleaf.com' },
    location: '456 Oak Ave, Portland, OR',
    items: [
      { name: 'Baby Carrots', quantity: 20, unit: 'lbs', price: 2.8 },
      { name: 'Fresh Herbs Mix', quantity: 5, unit: 'lbs', price: 8.0 },
      { name: 'Organic Cucumbers', quantity: 12, unit: 'lbs', price: 3.5 },
    ],
    total: 138.00,
    status: 'confirmed',
    pickupDate: '2025-11-06',
    pickupTime: '10:00 AM - 12:00 PM',
    specialInstructions: '',
    createdAt: '2025-11-05 08:15 AM',
  },
  {
    id: 'ORD-003',
    restaurantName: 'Farm Table Cafe',
    contact: { phone: '(555) 345-6789', email: 'orders@farmtable.com' },
    location: '789 Elm St, Portland, OR',
    items: [
      { name: 'Sweet Peppers', quantity: 8, unit: 'lbs', price: 4.2 },
      { name: 'Heirloom Tomatoes', quantity: 10, unit: 'lbs', price: 5.5 },
    ],
    total: 88.60,
    status: 'ready',
    pickupDate: '2025-11-05',
    pickupTime: '2:00 PM - 4:00 PM',
    specialInstructions: 'Will send driver Mike for pickup',
    createdAt: '2025-11-04 03:45 PM',
  },
  {
    id: 'ORD-004',
    restaurantName: 'Urban Kitchen',
    contact: { phone: '(555) 456-7890', email: 'supply@urbankitchen.com' },
    location: '321 Pine Rd, Portland, OR',
    items: [
      { name: 'Organic Spinach', quantity: 15, unit: 'lbs', price: 4.0 },
      { name: 'Fresh Kale', quantity: 12, unit: 'lbs', price: 3.8 },
      { name: 'Arugula', quantity: 8, unit: 'lbs', price: 6.5 },
    ],
    total: 157.60,
    status: 'completed',
    pickupDate: '2025-11-04',
    pickupTime: '9:00 AM - 11:00 AM',
    specialInstructions: '',
    createdAt: '2025-11-03 02:20 PM',
  },
  {
    id: 'ORD-005',
    restaurantName: 'Harvest Moon Grill',
    contact: { phone: '(555) 567-8901', email: 'manager@harvestmoon.com' },
    location: '654 Maple Dr, Portland, OR',
    items: [
      { name: 'Cherry Tomatoes', quantity: 10, unit: 'lbs', price: 5.0 },
    ],
    total: 50.00,
    status: 'pending',
    pickupDate: '2025-11-07',
    pickupTime: '7:00 AM - 9:00 AM',
    specialInstructions: 'Early pickup needed for weekend prep',
    createdAt: '2025-11-05 10:00 AM',
  },
];

type OrderStatus = 'all' | 'pending' | 'confirmed' | 'ready' | 'completed';

export default function FarmerOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus>('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [actionDialog, setActionDialog] = useState<'accept' | 'reject' | null>(null);
  const [actionNote, setActionNote] = useState('');

  // Filter orders
  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.restaurantName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Count by status
  const statusCounts = {
    all: mockOrders.length,
    pending: mockOrders.filter(o => o.status === 'pending').length,
    confirmed: mockOrders.filter(o => o.status === 'confirmed').length,
    ready: mockOrders.filter(o => o.status === 'ready').length,
    completed: mockOrders.filter(o => o.status === 'completed').length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>;
      case 'confirmed':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Confirmed</Badge>;
      case 'ready':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ready for Pickup</Badge>;
      case 'completed':
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Completed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const handleViewOrder = (order: typeof mockOrders[0]) => {
    setSelectedOrder(order);
    setShowDetailDialog(true);
  };

  const handleAccept = (order: typeof mockOrders[0]) => {
    setSelectedOrder(order);
    setActionDialog('accept');
  };

  const handleReject = (order: typeof mockOrders[0]) => {
    setSelectedOrder(order);
    setActionDialog('reject');
  };

  const handleActionSubmit = () => {
    console.log(`${actionDialog} order ${selectedOrder?.id}:`, actionNote);
    setActionDialog(null);
    setActionNote('');
    setSelectedOrder(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <p className="text-gray-600 mt-1">Manage incoming orders from restaurants</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{statusCounts.pending}</div>
            <p className="text-xs text-gray-500 mt-1">Needs your action</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Confirmed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{statusCounts.confirmed}</div>
            <p className="text-xs text-gray-500 mt-1">Being prepared</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ready for Pickup</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{statusCounts.ready}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting collection</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              ${mockOrders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">All orders</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by order ID or restaurant..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as OrderStatus)}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Orders ({statusCounts.all})</SelectItem>
                  <SelectItem value="pending">Pending ({statusCounts.pending})</SelectItem>
                  <SelectItem value="confirmed">Confirmed ({statusCounts.confirmed})</SelectItem>
                  <SelectItem value="ready">Ready ({statusCounts.ready})</SelectItem>
                  <SelectItem value="completed">Completed ({statusCounts.completed})</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Orders Table */}
          <div className="space-y-3">
            {filteredOrders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900">No orders found</h3>
                <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      {/* Left: Order Info */}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg">{order.id}</h3>
                          {getStatusBadge(order.status)}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Package className="h-4 w-4" />
                            <span className="font-medium">{order.restaurantName}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>{order.pickupDate} • {order.pickupTime}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <DollarSign className="h-4 w-4" />
                            <span className="font-semibold">${order.total.toFixed(2)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="h-4 w-4" />
                            <span>Ordered {order.createdAt}</span>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''}: {order.items.map(i => `${i.quantity} ${i.unit} ${i.name}`).join(', ')}
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="flex flex-col gap-2 md:items-end">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewOrder(order)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        {order.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleAccept(order)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleReject(order)}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details - {selectedOrder?.id}</DialogTitle>
            <DialogDescription>Complete order information and customer details</DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              {/* Status */}
              <div>
                <label className="text-sm font-medium text-gray-700">Status</label>
                <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
              </div>

              {/* Customer Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Restaurant</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.restaurantName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Order Date</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.createdAt}</p>
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span>{selectedOrder.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span>{selectedOrder.contact.email}</span>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Pickup Location
                </label>
                <p className="mt-1 text-gray-900">{selectedOrder.location}</p>
              </div>

              {/* Pickup Schedule */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Pickup Date</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.pickupDate}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Pickup Time</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.pickupTime}</p>
                </div>
              </div>

              {/* Items */}
              <div>
                <label className="text-sm font-medium text-gray-700">Order Items</label>
                <div className="mt-2 border rounded-lg divide-y">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="p-3 flex justify-between items-center">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.quantity} {item.unit} @ ${item.price}/{item.unit}</p>
                      </div>
                      <p className="font-semibold">${(item.quantity * item.price).toFixed(2)}</p>
                    </div>
                  ))}
                  <div className="p-3 flex justify-between items-center bg-gray-50 font-semibold">
                    <span>Total</span>
                    <span className="text-lg">${selectedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Special Instructions */}
              {selectedOrder.specialInstructions && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Special Instructions</label>
                  <p className="mt-1 text-gray-900 bg-yellow-50 p-3 rounded border border-yellow-200">
                    {selectedOrder.specialInstructions}
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailDialog(false)}>Close</Button>
            {selectedOrder?.status === 'pending' && (
              <>
                <Button onClick={() => {
                  setShowDetailDialog(false);
                  handleAccept(selectedOrder);
                }} className="bg-green-600 hover:bg-green-700">
                  Accept Order
                </Button>
                <Button variant="destructive" onClick={() => {
                  setShowDetailDialog(false);
                  handleReject(selectedOrder);
                }}>
                  Reject Order
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Accept/Reject Action Dialog */}
      <Dialog open={actionDialog !== null} onOpenChange={() => setActionDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionDialog === 'accept' ? 'Accept Order' : 'Reject Order'} - {selectedOrder?.id}
            </DialogTitle>
            <DialogDescription>
              {actionDialog === 'accept'
                ? 'Confirm that you can fulfill this order by the scheduled pickup time.'
                : 'Please provide a reason for rejecting this order.'
              }
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder={actionDialog === 'accept' ? 'Add notes (optional)...' : 'Reason for rejection...'}
              value={actionNote}
              onChange={(e) => setActionNote(e.target.value)}
              rows={4}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setActionDialog(null);
              setActionNote('');
            }}>
              Cancel
            </Button>
            <Button
              onClick={handleActionSubmit}
              className={actionDialog === 'accept' ? 'bg-green-600 hover:bg-green-700' : ''}
              variant={actionDialog === 'reject' ? 'destructive' : 'default'}
            >
              {actionDialog === 'accept' ? 'Confirm Accept' : 'Confirm Reject'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
