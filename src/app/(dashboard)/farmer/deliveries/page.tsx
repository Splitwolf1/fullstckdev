'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Calendar,
  Clock,
  Truck,
  Package,
  MapPin,
  Search,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Navigation
} from 'lucide-react';

// Mock delivery data
const mockDeliveries = [
  {
    id: 'DEL-001',
    orderId: 'ORD-001',
    restaurant: 'Fresh Bistro',
    driver: 'John Smith',
    vehicle: 'Truck #3',
    items: ['15 lbs Organic Tomatoes', '10 lbs Fresh Lettuce'],
    pickupTime: '8:00 AM',
    deliveryTime: '10:30 AM',
    status: 'in_transit',
    progress: 65,
    eta: '25 mins',
    date: '2025-11-06',
    location: '123 Main St, Portland, OR',
  },
  {
    id: 'DEL-002',
    orderId: 'ORD-002',
    restaurant: 'Green Leaf Restaurant',
    driver: 'Sarah Johnson',
    vehicle: 'Van #5',
    items: ['20 lbs Baby Carrots', '5 lbs Fresh Herbs Mix', '12 lbs Organic Cucumbers'],
    pickupTime: '10:00 AM',
    deliveryTime: '12:30 PM',
    status: 'scheduled',
    progress: 0,
    eta: '2 hrs',
    date: '2025-11-06',
    location: '456 Oak Ave, Portland, OR',
  },
  {
    id: 'DEL-003',
    orderId: 'ORD-003',
    restaurant: 'Farm Table Cafe',
    driver: 'Mike Davis',
    vehicle: 'Truck #1',
    items: ['8 lbs Sweet Peppers', '10 lbs Heirloom Tomatoes'],
    pickupTime: '2:00 PM',
    deliveryTime: '3:45 PM',
    status: 'picked_up',
    progress: 30,
    eta: '1 hr',
    date: '2025-11-05',
    location: '789 Elm St, Portland, OR',
  },
  {
    id: 'DEL-004',
    orderId: 'ORD-004',
    restaurant: 'Urban Kitchen',
    driver: 'Lisa Brown',
    vehicle: 'Van #2',
    items: ['15 lbs Organic Spinach', '12 lbs Fresh Kale', '8 lbs Arugula'],
    pickupTime: '9:00 AM',
    deliveryTime: '10:45 AM',
    status: 'delivered',
    progress: 100,
    eta: 'Completed',
    date: '2025-11-04',
    location: '321 Pine Rd, Portland, OR',
  },
  {
    id: 'DEL-005',
    orderId: 'ORD-005',
    restaurant: 'Harvest Moon Grill',
    driver: 'Not assigned',
    vehicle: 'Not assigned',
    items: ['10 lbs Cherry Tomatoes'],
    pickupTime: '7:00 AM',
    deliveryTime: '9:00 AM',
    status: 'scheduled',
    progress: 0,
    eta: 'Tomorrow',
    date: '2025-11-07',
    location: '654 Maple Dr, Portland, OR',
  },
];

type DeliveryStatus = 'all' | 'scheduled' | 'picked_up' | 'in_transit' | 'delivered';

export default function FarmerDeliveriesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<DeliveryStatus>('all');

  const filteredDeliveries = mockDeliveries.filter(delivery => {
    const matchesSearch =
      delivery.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      delivery.restaurant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      delivery.driver.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || delivery.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: mockDeliveries.length,
    scheduled: mockDeliveries.filter(d => d.status === 'scheduled').length,
    picked_up: mockDeliveries.filter(d => d.status === 'picked_up').length,
    in_transit: mockDeliveries.filter(d => d.status === 'in_transit').length,
    delivered: mockDeliveries.filter(d => d.status === 'delivered').length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Scheduled</Badge>;
      case 'picked_up':
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Picked Up</Badge>;
      case 'in_transit':
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">In Transit</Badge>;
      case 'delivered':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Delivered</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="h-5 w-5 text-blue-600" />;
      case 'picked_up':
        return <Package className="h-5 w-5 text-purple-600" />;
      case 'in_transit':
        return <Truck className="h-5 w-5 text-orange-600" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-600" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Delivery Schedule</h1>
        <p className="text-gray-600 mt-1">Track pickups and deliveries for your orders</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Scheduled
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{statusCounts.scheduled}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting pickup</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Truck className="h-4 w-4" />
              In Transit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{statusCounts.in_transit}</div>
            <p className="text-xs text-gray-500 mt-1">On the way</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Delivered Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{statusCounts.delivered}</div>
            <p className="text-xs text-gray-500 mt-1">Successfully completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              On-Time Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">96%</div>
            <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by delivery ID, restaurant, or driver..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
      </Card>

      {/* Tabs */}
      <Tabs value={statusFilter} onValueChange={(value) => setStatusFilter(value as DeliveryStatus)}>
        <TabsList>
          <TabsTrigger value="all">All ({statusCounts.all})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({statusCounts.scheduled})</TabsTrigger>
          <TabsTrigger value="in_transit">In Transit ({statusCounts.in_transit})</TabsTrigger>
          <TabsTrigger value="delivered">Delivered ({statusCounts.delivered})</TabsTrigger>
        </TabsList>

        <TabsContent value={statusFilter} className="mt-6 space-y-4">
          {filteredDeliveries.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Truck className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900">No deliveries found</h3>
                <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
              </CardContent>
            </Card>
          ) : (
            filteredDeliveries.map((delivery) => (
              <Card key={delivery.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Left: Status Icon */}
                    <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full flex-shrink-0">
                      {getStatusIcon(delivery.status)}
                    </div>

                    {/* Middle: Delivery Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-lg">{delivery.id}</h3>
                          <p className="text-sm text-gray-500">Order {delivery.orderId}</p>
                        </div>
                        {getStatusBadge(delivery.status)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Package className="h-4 w-4" />
                          <span className="font-medium">{delivery.restaurant}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{delivery.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Truck className="h-4 w-4" />
                          <span>Driver: {delivery.driver}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Navigation className="h-4 w-4" />
                          <span>Vehicle: {delivery.vehicle}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="h-4 w-4" />
                          <span>{delivery.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>Pickup: {delivery.pickupTime} • Delivery: {delivery.deliveryTime}</span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs font-medium text-gray-700 mb-1">Items:</p>
                        <p className="text-sm text-gray-600">{delivery.items.join(', ')}</p>
                      </div>

                      {/* Progress Bar */}
                      {delivery.status !== 'scheduled' && delivery.status !== 'delivered' && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>Delivery Progress</span>
                            <span>{delivery.progress}%</span>
                          </div>
                          <Progress value={delivery.progress} className="h-2" />
                        </div>
                      )}

                      {delivery.status === 'delivered' && (
                        <div className="bg-green-50 p-3 rounded-lg flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span className="text-sm font-medium text-green-800">
                            Delivered successfully on {delivery.date}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Right: ETA & Actions */}
                    <div className="flex flex-col items-end gap-3 lg:w-40">
                      <div className="text-right">
                        <p className="text-xs text-gray-500">ETA</p>
                        <p className="text-lg font-bold text-gray-900">{delivery.eta}</p>
                      </div>
                      <Button variant="outline" size="sm" className="w-full">
                        <MapPin className="h-4 w-4 mr-2" />
                        Track
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
