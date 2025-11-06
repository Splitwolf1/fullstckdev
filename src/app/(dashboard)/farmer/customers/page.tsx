'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Search,
  Star,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Eye,
  Heart
} from 'lucide-react';

// Mock customer data
const mockCustomers = [
  {
    id: 'CUST-001',
    name: 'Fresh Bistro',
    type: 'Restaurant',
    email: 'orders@freshbistro.com',
    phone: '(555) 123-4567',
    address: '123 Main St, Portland, OR',
    since: '2024-03-15',
    totalOrders: 48,
    totalSpent: 4850.50,
    avgOrderValue: 101.05,
    lastOrder: '2025-11-05',
    rating: 4.9,
    status: 'active',
    favoriteProducts: ['Organic Tomatoes', 'Fresh Lettuce', 'Cucumbers'],
    orderFrequency: 'Weekly',
    paymentStatus: 'excellent',
  },
  {
    id: 'CUST-002',
    name: 'Green Leaf Restaurant',
    type: 'Restaurant',
    email: 'procurement@greenleaf.com',
    phone: '(555) 234-5678',
    address: '456 Oak Ave, Portland, OR',
    since: '2024-05-20',
    totalOrders: 36,
    totalSpent: 3240.00,
    avgOrderValue: 90.00,
    lastOrder: '2025-11-03',
    rating: 4.7,
    status: 'active',
    favoriteProducts: ['Baby Carrots', 'Fresh Herbs', 'Peppers'],
    orderFrequency: 'Bi-weekly',
    paymentStatus: 'good',
  },
  {
    id: 'CUST-003',
    name: 'Farm Table Cafe',
    type: 'Restaurant',
    email: 'orders@farmtable.com',
    phone: '(555) 345-6789',
    address: '789 Elm St, Portland, OR',
    since: '2024-01-10',
    totalOrders: 62,
    totalSpent: 5890.75,
    avgOrderValue: 95.01,
    lastOrder: '2025-11-04',
    rating: 4.8,
    status: 'active',
    favoriteProducts: ['Heirloom Tomatoes', 'Sweet Peppers', 'Arugula'],
    orderFrequency: 'Weekly',
    paymentStatus: 'excellent',
  },
  {
    id: 'CUST-004',
    name: 'Urban Kitchen',
    type: 'Restaurant',
    email: 'supply@urbankitchen.com',
    phone: '(555) 456-7890',
    address: '321 Pine Rd, Portland, OR',
    since: '2024-07-08',
    totalOrders: 28,
    totalSpent: 2450.00,
    avgOrderValue: 87.50,
    lastOrder: '2025-10-28',
    rating: 4.5,
    status: 'inactive',
    favoriteProducts: ['Spinach', 'Kale', 'Mixed Greens'],
    orderFrequency: 'Monthly',
    paymentStatus: 'fair',
    daysSinceLastOrder: 8,
  },
  {
    id: 'CUST-005',
    name: 'Harvest Moon Grill',
    type: 'Restaurant',
    email: 'manager@harvestmoon.com',
    phone: '(555) 567-8901',
    address: '654 Maple Dr, Portland, OR',
    since: '2024-09-12',
    totalOrders: 15,
    totalSpent: 1380.00,
    avgOrderValue: 92.00,
    lastOrder: '2025-11-02',
    rating: 4.6,
    status: 'active',
    favoriteProducts: ['Cherry Tomatoes', 'Basil', 'Zucchini'],
    orderFrequency: 'Bi-weekly',
    paymentStatus: 'good',
  },
];

export default function FarmerCustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<typeof mockCustomers[0] | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCustomers = filteredCustomers.filter(c => c.status === 'active');
  const inactiveCustomers = filteredCustomers.filter(c => c.status === 'inactive');

  const getStatusBadge = (status: string) => {
    return status === 'active' ? (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inactive</Badge>
    );
  };

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case 'excellent':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Excellent</Badge>;
      case 'good':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Good</Badge>;
      case 'fair':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Fair</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const renderCustomerCard = (customer: typeof mockCustomers[0]) => (
    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 flex-1">
              <Avatar className="h-14 w-14">
                <AvatarFallback className="bg-green-100 text-green-700 font-semibold text-lg">
                  {customer.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{customer.name}</h3>
                <p className="text-sm text-gray-500">{customer.type}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">{customer.rating}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              {getStatusBadge(customer.status)}
              {getPaymentBadge(customer.paymentStatus)}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 py-3 border-y">
            <div>
              <p className="text-xs text-gray-500">Total Orders</p>
              <p className="text-lg font-bold text-gray-900">{customer.totalOrders}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Spent</p>
              <p className="text-lg font-bold text-green-600">${customer.totalSpent.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Avg Order</p>
              <p className="text-lg font-bold text-gray-900">${customer.avgOrderValue.toFixed(2)}</p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{customer.address}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>Customer since {customer.since} • Orders {customer.orderFrequency}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <ShoppingCart className="h-4 w-4" />
              <span>Last order: {customer.lastOrder}</span>
            </div>
          </div>

          {/* Favorite Products */}
          <div>
            <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
              <Heart className="h-3 w-3" />
              Favorite Products
            </p>
            <div className="flex flex-wrap gap-1">
              {customer.favoriteProducts.map((product, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {product}
                </Badge>
              ))}
            </div>
          </div>

          {/* Alerts */}
          {customer.status === 'inactive' && customer.daysSinceLastOrder && (
            <div className="bg-yellow-50 p-3 rounded-lg flex items-center gap-2 border border-yellow-200">
              <TrendingDown className="h-5 w-5 text-yellow-600" />
              <span className="text-sm text-yellow-800">
                No orders in {customer.daysSinceLastOrder} days - Consider reaching out
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => {
                setSelectedCustomer(customer);
                setShowDetailDialog(true);
              }}
            >
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </Button>
            <Button variant="outline" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Call
            </Button>
            <Button variant="outline" size="sm">
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
        <p className="text-gray-600 mt-1">Manage your restaurant and market customers</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{mockCustomers.length}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">+3</span>
              <span className="text-xs text-gray-500">this month</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {mockCustomers.filter(c => c.status === 'active').length}
            </div>
            <p className="text-xs text-gray-500 mt-1">Ordered recently</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              ${mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
            </div>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {(mockCustomers.reduce((sum, c) => sum + c.rating, 0) / mockCustomers.length).toFixed(1)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Customer satisfaction</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search customers by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
      </Card>

      {/* Tabs */}
      <Tabs value={statusFilter} onValueChange={(value) => setStatusFilter(value as 'all' | 'active' | 'inactive')}>
        <TabsList>
          <TabsTrigger value="all">All Customers ({mockCustomers.length})</TabsTrigger>
          <TabsTrigger value="active">Active ({activeCustomers.length})</TabsTrigger>
          <TabsTrigger value="inactive">Inactive ({inactiveCustomers.length})</TabsTrigger>
        </TabsList>

        <TabsContent value={statusFilter} className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredCustomers.map(renderCustomerCard)}
          </div>
        </TabsContent>
      </Tabs>

      {/* Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-green-100 text-green-700 font-semibold">
                  {selectedCustomer?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              {selectedCustomer?.name}
            </DialogTitle>
            <DialogDescription>{selectedCustomer?.type}</DialogDescription>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-4">
              {/* Status & Rating */}
              <div className="flex items-center gap-4">
                {getStatusBadge(selectedCustomer.status)}
                {getPaymentBadge(selectedCustomer.paymentStatus)}
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{selectedCustomer.rating}</span>
                </div>
              </div>

              {/* Contact */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h4 className="font-medium text-gray-900">Contact Information</h4>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{selectedCustomer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span>{selectedCustomer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{selectedCustomer.address}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-blue-600">{selectedCustomer.totalOrders}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Total Spent</p>
                  <p className="text-2xl font-bold text-green-600">${selectedCustomer.totalSpent.toLocaleString()}</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Avg Order</p>
                  <p className="text-2xl font-bold text-purple-600">${selectedCustomer.avgOrderValue.toFixed(2)}</p>
                </div>
              </div>

              {/* History */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Customer History</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer Since</span>
                    <span className="font-semibold">{selectedCustomer.since}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Order</span>
                    <span className="font-semibold">{selectedCustomer.lastOrder}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Frequency</span>
                    <span className="font-semibold">{selectedCustomer.orderFrequency}</span>
                  </div>
                </div>
              </div>

              {/* Favorite Products */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Favorite Products</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCustomer.favoriteProducts.map((product, idx) => (
                    <Badge key={idx} variant="outline">
                      {product}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailDialog(false)}>Close</Button>
            <Button>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Create Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
