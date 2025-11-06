'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Search,
  Package,
  Calendar,
  DollarSign,
  Eye,
  XCircle,
  Clock,
  CheckCircle,
  Truck,
  Download,
  MessageSquare
} from 'lucide-react';

// Mock order data
const mockOrders = [
  {
    id: 'ORD-2401',
    farmName: 'Green Valley Farm',
    date: '2025-11-05',
    status: 'in_transit',
    items: [
      { name: 'Organic Tomatoes', quantity: 15, unit: 'lbs', price: 4.5 },
      { name: 'Fresh Lettuce', quantity: 10, unit: 'lbs', price: 3.2 },
    ],
    subtotal: 99.50,
    deliveryFee: 8.50,
    total: 108.00,
    deliveryDate: '2025-11-06',
    deliveryTime: '10:00 AM - 12:00 PM',
    driver: 'John Smith',
    driverPhone: '(555) 123-4567',
    eta: '45 mins',
  },
  {
    id: 'ORD-2402',
    farmName: 'Sunny Acres',
    date: '2025-11-05',
    status: 'confirmed',
    items: [
      { name: 'Baby Carrots', quantity: 20, unit: 'lbs', price: 2.8 },
      { name: 'Sweet Peppers', quantity: 8, unit: 'lbs', price: 4.2 },
    ],
    subtotal: 89.60,
    deliveryFee: 8.50,
    total: 98.10,
    deliveryDate: '2025-11-07',
    deliveryTime: '8:00 AM - 10:00 AM',
    driver: null,
    driverPhone: null,
    eta: null,
  },
  {
    id: 'ORD-2403',
    farmName: 'Harvest Hill Farm',
    date: '2025-11-04',
    status: 'delivered',
    items: [
      { name: 'Organic Spinach', quantity: 12, unit: 'lbs', price: 4.0 },
      { name: 'Fresh Kale', quantity: 8, unit: 'lbs', price: 3.8 },
    ],
    subtotal: 78.40,
    deliveryFee: 8.50,
    total: 86.90,
    deliveryDate: '2025-11-04',
    deliveryTime: '2:00 PM - 4:00 PM',
    driver: 'Sarah Johnson',
    driverPhone: '(555) 234-5678',
    eta: null,
  },
  {
    id: 'ORD-2404',
    farmName: 'Green Valley Farm',
    date: '2025-11-03',
    status: 'delivered',
    items: [
      { name: 'Cherry Tomatoes', quantity: 10, unit: 'lbs', price: 5.0 },
      { name: 'Fresh Herbs Mix', quantity: 3, unit: 'lbs', price: 8.0 },
    ],
    subtotal: 74.00,
    deliveryFee: 8.50,
    total: 82.50,
    deliveryDate: '2025-11-03',
    deliveryTime: '10:00 AM - 12:00 PM',
    driver: 'Mike Davis',
    driverPhone: '(555) 345-6789',
    eta: null,
  },
  {
    id: 'ORD-2405',
    farmName: 'Organic Meadows',
    date: '2025-11-02',
    status: 'cancelled',
    items: [
      { name: 'Heirloom Tomatoes', quantity: 15, unit: 'lbs', price: 5.5 },
    ],
    subtotal: 82.50,
    deliveryFee: 8.50,
    total: 91.00,
    deliveryDate: '2025-11-03',
    deliveryTime: '1:00 PM - 3:00 PM',
    driver: null,
    driverPhone: null,
    eta: null,
    cancellationReason: 'Product unavailable from farm',
  },
];

type OrderStatus = 'all' | 'confirmed' | 'in_transit' | 'delivered' | 'cancelled';

export default function RestaurantOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus>('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.farmName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: mockOrders.length,
    confirmed: mockOrders.filter(o => o.status === 'confirmed').length,
    in_transit: mockOrders.filter(o => o.status === 'in_transit').length,
    delivered: mockOrders.filter(o => o.status === 'delivered').length,
    cancelled: mockOrders.filter(o => o.status === 'cancelled').length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Confirmed</Badge>;
      case 'in_transit':
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">In Transit</Badge>;
      case 'delivered':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Delivered</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelled</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-5 w-5 text-blue-600" />;
      case 'in_transit':
        return <Truck className="h-5 w-5 text-orange-600" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const handleViewOrder = (order: typeof mockOrders[0]) => {
    setSelectedOrder(order);
    setShowDetailDialog(true);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600 mt-1">Track and manage your produce orders</p>
        </div>
        <Button>
          <Package className="h-4 w-4 mr-2" />
          Browse Products
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {statusCounts.confirmed + statusCounts.in_transit}
            </div>
            <p className="text-xs text-gray-500 mt-1">In progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Delivered</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{statusCounts.delivered}</div>
            <p className="text-xs text-gray-500 mt-1">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              ${mockOrders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0).toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">All orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Delivery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">1.8 days</div>
            <p className="text-xs text-gray-500 mt-1">Average time</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by order ID or farm name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
      </Card>

      {/* Order Tabs */}
      <Tabs value={statusFilter} onValueChange={(value) => setStatusFilter(value as OrderStatus)}>
        <TabsList>
          <TabsTrigger value="all">All ({statusCounts.all})</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed ({statusCounts.confirmed})</TabsTrigger>
          <TabsTrigger value="in_transit">In Transit ({statusCounts.in_transit})</TabsTrigger>
          <TabsTrigger value="delivered">Delivered ({statusCounts.delivered})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({statusCounts.cancelled})</TabsTrigger>
        </TabsList>

        <TabsContent value={statusFilter} className="mt-6 space-y-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900">No orders found</h3>
                <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Status Icon */}
                    <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full flex-shrink-0">
                      {getStatusIcon(order.status)}
                    </div>

                    {/* Order Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-lg">{order.id}</h3>
                          <p className="text-sm text-gray-500">{order.farmName}</p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="h-4 w-4" />
                          <span>Ordered: {order.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>Delivery: {order.deliveryDate} • {order.deliveryTime}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <DollarSign className="h-4 w-4" />
                          <span className="font-semibold">${order.total.toFixed(2)}</span>
                        </div>
                        {order.eta && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <Truck className="h-4 w-4" />
                            <span>ETA: {order.eta}</span>
                          </div>
                        )}
                      </div>

                      <div className="text-sm text-gray-500">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}: {order.items.map(i => `${i.quantity} ${i.unit} ${i.name}`).join(', ')}
                      </div>

                      {order.status === 'cancelled' && order.cancellationReason && (
                        <div className="bg-red-50 p-3 rounded-lg flex items-start gap-2">
                          <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-red-800">Cancelled</p>
                            <p className="text-sm text-red-700">{order.cancellationReason}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 lg:w-40">
                      <Button variant="outline" size="sm" onClick={() => handleViewOrder(order)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      {order.status === 'in_transit' && (
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Contact Driver
                        </Button>
                      )}
                      {order.status === 'delivered' && (
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Invoice
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Order Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details - {selectedOrder?.id}</DialogTitle>
            <DialogDescription>Complete order information</DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              {/* Status */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-gray-700">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                </div>
                {selectedOrder.eta && (
                  <div className="text-right">
                    <label className="text-sm font-medium text-gray-700">ETA</label>
                    <p className="text-lg font-bold text-gray-900 mt-1">{selectedOrder.eta}</p>
                  </div>
                )}
              </div>

              {/* Farm & Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Farm</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.farmName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Order Date</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.date}</p>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Delivery Date</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.deliveryDate}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Delivery Window</label>
                  <p className="mt-1 text-gray-900">{selectedOrder.deliveryTime}</p>
                </div>
              </div>

              {/* Driver Info */}
              {selectedOrder.driver && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-sm font-medium text-gray-700">Driver Information</label>
                  <div className="mt-2 space-y-1">
                    <p className="text-gray-900 font-medium">{selectedOrder.driver}</p>
                    <p className="text-sm text-gray-600">{selectedOrder.driverPhone}</p>
                  </div>
                </div>
              )}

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
                  <div className="p-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span>${selectedOrder.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Delivery Fee</span>
                      <span>${selectedOrder.deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                      <span>Total</span>
                      <span>${selectedOrder.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cancellation Reason */}
              {selectedOrder.status === 'cancelled' && selectedOrder.cancellationReason && (
                <div className="bg-red-50 p-4 rounded-lg">
                  <label className="text-sm font-medium text-red-900">Cancellation Reason</label>
                  <p className="mt-1 text-red-800">{selectedOrder.cancellationReason}</p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailDialog(false)}>Close</Button>
            {selectedOrder?.status === 'delivered' && (
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Download Invoice
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
