'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  MapPin,
  Truck,
  Phone,
  MessageSquare,
  Clock,
  CheckCircle,
  Package,
  Navigation,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function OrderTrackingPage() {
  const [selectedOrder, setSelectedOrder] = useState('ORD-2001');

  // Mock order data
  const orders = [
    {
      id: 'ORD-2001',
      status: 'in_transit',
      farm: 'Green Valley Farm',
      driver: 'John Smith',
      driverPhone: '(555) 123-4567',
      vehicle: 'VAN-042',
      items: [
        { name: 'Organic Tomatoes', quantity: 15, unit: 'lbs' },
        { name: 'Fresh Lettuce', quantity: 10, unit: 'lbs' },
      ],
      total: 99.50,
      estimatedArrival: '2:30 PM',
      currentLocation: { lat: 40.7128, lng: -74.0060 },
      progress: 75,
      timeline: [
        { status: 'placed', label: 'Order Placed', time: '10:00 AM', completed: true },
        { status: 'confirmed', label: 'Confirmed by Farm', time: '10:15 AM', completed: true },
        { status: 'preparing', label: 'Preparing Order', time: '11:00 AM', completed: true },
        { status: 'picked_up', label: 'Picked Up', time: '12:30 PM', completed: true },
        { status: 'in_transit', label: 'In Transit', time: '1:45 PM', completed: true, active: true },
        { status: 'delivered', label: 'Delivered', time: 'Est. 2:30 PM', completed: false },
      ],
    },
    {
      id: 'ORD-2002',
      status: 'preparing',
      farm: 'Sunrise Organics',
      driver: 'Not assigned',
      driverPhone: null,
      vehicle: null,
      items: [
        { name: 'Organic Carrots', quantity: 20, unit: 'lbs' },
        { name: 'Fresh Herbs', quantity: 5, unit: 'lbs' },
      ],
      total: 110.00,
      estimatedArrival: '4:00 PM',
      currentLocation: null,
      progress: 40,
      timeline: [
        { status: 'placed', label: 'Order Placed', time: '1:00 PM', completed: true },
        { status: 'confirmed', label: 'Confirmed by Farm', time: '1:10 PM', completed: true },
        { status: 'preparing', label: 'Preparing Order', time: '1:30 PM', completed: true, active: true },
        { status: 'picked_up', label: 'Ready for Pickup', time: 'Est. 3:00 PM', completed: false },
        { status: 'in_transit', label: 'In Transit', time: 'Est. 3:15 PM', completed: false },
        { status: 'delivered', label: 'Delivered', time: 'Est. 4:00 PM', completed: false },
      ],
    },
    {
      id: 'ORD-2003',
      status: 'delivered',
      farm: 'Fresh Fields Co.',
      driver: 'Mike Davis',
      driverPhone: '(555) 789-0123',
      vehicle: 'VAN-038',
      items: [
        { name: 'Strawberries', quantity: 8, unit: 'lbs' },
        { name: 'Potatoes', quantity: 12, unit: 'lbs' },
      ],
      total: 78.40,
      estimatedArrival: null,
      deliveredAt: '11:45 AM',
      currentLocation: null,
      progress: 100,
      timeline: [
        { status: 'placed', label: 'Order Placed', time: '8:00 AM', completed: true },
        { status: 'confirmed', label: 'Confirmed by Farm', time: '8:10 AM', completed: true },
        { status: 'preparing', label: 'Preparing Order', time: '8:30 AM', completed: true },
        { status: 'picked_up', label: 'Picked Up', time: '10:00 AM', completed: true },
        { status: 'in_transit', label: 'In Transit', time: '10:45 AM', completed: true },
        { status: 'delivered', label: 'Delivered', time: '11:45 AM', completed: true, active: true },
      ],
    },
  ];

  const currentOrder = orders.find(o => o.id === selectedOrder) || orders[0];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_transit':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'delivered':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'in_transit':
        return 'In Transit';
      case 'preparing':
        return 'Preparing';
      case 'delivered':
        return 'Delivered';
      default:
        return status;
    }
  };

  return (
    <div className="p-8">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Track Your Orders</h1>
          <p className="text-gray-500 mt-1">Real-time delivery tracking and order updates</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Active Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {orders.map((order) => (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrder(order.id)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedOrder === order.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-semibold text-gray-900">{order.id}</div>
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusText(order.status)}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p className="font-medium">{order.farm}</p>
                      <div className="flex items-center gap-1">
                        {order.status === 'delivered' ? (
                          <>
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            <span className="text-green-600">Delivered {order.deliveredAt}</span>
                          </>
                        ) : (
                          <>
                            <Clock className="h-3 w-3" />
                            <span>ETA: {order.estimatedArrival}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Order Details & Tracking */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map View */}
            {currentOrder.status !== 'delivered' && currentOrder.status !== 'preparing' && (
              <Card>
                <CardContent className="p-6">
                  <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-[300px] flex items-center justify-center">
                    <div className="text-center">
                      <Navigation className="h-16 w-16 text-green-600 mx-auto mb-4 animate-pulse" />
                      <p className="text-lg font-semibold text-gray-900">Live Tracking Active</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Your delivery is {currentOrder.progress}% complete
                      </p>
                      <div className="mt-4 max-w-xs mx-auto">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-600 rounded-full transition-all"
                            style={{ width: `${currentOrder.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Order Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>Order {currentOrder.id}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">From {currentOrder.farm}</p>
                  </div>
                  <Badge className={getStatusColor(currentOrder.status)} variant="secondary">
                    {getStatusText(currentOrder.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Delivery Info */}
                {currentOrder.driver !== 'Not assigned' && (
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <Truck className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">Driver Information</h4>
                      <p className="text-sm text-gray-600 mt-1">{currentOrder.driver}</p>
                      <p className="text-sm text-gray-500">Vehicle: {currentOrder.vehicle}</p>
                      {currentOrder.driverPhone && (
                        <div className="flex gap-2 mt-2">
                          <Button variant="outline" size="sm" className="gap-1">
                            <Phone className="h-3 w-3" />
                            Call
                          </Button>
                          <Button variant="outline" size="sm" className="gap-1">
                            <MessageSquare className="h-3 w-3" />
                            Message
                          </Button>
                        </div>
                      )}
                    </div>
                    {currentOrder.estimatedArrival && (
                      <div className="text-right">
                        <p className="text-sm text-gray-500">ETA</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {currentOrder.estimatedArrival}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Order Items */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Order Items</h4>
                  <div className="space-y-2">
                    {currentOrder.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center p-3 border rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-900">{item.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {item.quantity} {item.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-green-600">
                      ${currentOrder.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Delivery Timeline</h4>
                  <div className="space-y-4">
                    {currentOrder.timeline.map((step, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              step.completed
                                ? 'bg-green-100 text-green-600'
                                : 'bg-gray-100 text-gray-400'
                            } ${step.active ? 'ring-4 ring-green-100' : ''}`}
                          >
                            {step.completed ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              <Clock className="h-5 w-5" />
                            )}
                          </div>
                          {index < currentOrder.timeline.length - 1 && (
                            <div
                              className={`w-0.5 h-12 ${
                                step.completed ? 'bg-green-300' : 'bg-gray-200'
                              }`}
                            />
                          )}
                        </div>
                        <div className="flex-1 pb-8">
                          <div className="flex items-center justify-between">
                            <p
                              className={`font-medium ${
                                step.active ? 'text-green-600' : 'text-gray-900'
                              }`}
                            >
                              {step.label}
                            </p>
                            <p className="text-sm text-gray-500">{step.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                {currentOrder.status !== 'delivered' && (
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                    <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700">
                      Cancel Order
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
