import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Truck,
  Package,
  Clock,
  MapPin,
  CheckCircle,
  AlertTriangle,
  Navigation,
  DollarSign,
} from 'lucide-react';

export default function DistributorDashboard() {
  // Mock data
  const stats = {
    activeDeliveries: { value: '8', status: '3 in progress' },
    completedToday: { value: '24', onTime: '22 on-time' },
    totalRevenue: { value: '$2,840', change: '+15.3%' },
    avgDeliveryTime: { value: '38 min', status: 'Below target' },
  };

  const activeRoutes = [
    {
      id: 'ROUTE-301',
      driver: 'John Smith',
      vehicle: 'VAN-042',
      stops: 5,
      completed: 2,
      currentStop: 'Fresh Bistro',
      eta: '12 min',
      status: 'on_time',
      pickupTime: '8:00 AM',
      items: ['Tomatoes (50 lbs)', 'Lettuce (30 lbs)'],
    },
    {
      id: 'ROUTE-302',
      driver: 'Sarah Johnson',
      vehicle: 'TRUCK-015',
      stops: 3,
      completed: 1,
      currentStop: 'Green Valley Farm',
      eta: '25 min',
      status: 'picking_up',
      pickupTime: '9:30 AM',
      items: ['Mixed Vegetables (100 lbs)'],
    },
    {
      id: 'ROUTE-303',
      driver: 'Mike Davis',
      vehicle: 'VAN-038',
      stops: 4,
      completed: 3,
      currentStop: 'Organic Kitchen',
      eta: '8 min',
      status: 'delayed',
      pickupTime: '7:15 AM',
      items: ['Herbs (15 lbs)', 'Peppers (25 lbs)'],
    },
  ];

  const upcomingPickups = [
    {
      id: 'PICKUP-501',
      farm: 'Sunrise Organics',
      time: '2:00 PM',
      items: 'Carrots (75 lbs), Potatoes (100 lbs)',
      destination: 'Downtown Market',
      priority: 'high',
    },
    {
      id: 'PICKUP-502',
      farm: 'Green Valley Farm',
      time: '3:30 PM',
      items: 'Mixed Produce (50 lbs)',
      destination: 'Fresh Bistro',
      priority: 'normal',
    },
    {
      id: 'PICKUP-503',
      farm: 'Harvest Hills',
      time: '4:15 PM',
      items: 'Seasonal Vegetables (80 lbs)',
      destination: 'City Restaurant',
      priority: 'normal',
    },
  ];

  const fleetStatus = [
    { vehicle: 'VAN-042', driver: 'John Smith', status: 'active', condition: 'good', fuel: '75%' },
    { vehicle: 'TRUCK-015', driver: 'Sarah Johnson', status: 'active', condition: 'good', fuel: '60%' },
    { vehicle: 'VAN-038', driver: 'Mike Davis', status: 'active', condition: 'fair', fuel: '40%' },
    { vehicle: 'VAN-051', driver: null, status: 'available', condition: 'good', fuel: '100%' },
    { vehicle: 'TRUCK-022', driver: null, status: 'maintenance', condition: 'poor', fuel: 'N/A' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on_time':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'picking_up':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'delayed':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'on_time':
        return 'On Time';
      case 'picking_up':
        return 'Picking Up';
      case 'delayed':
        return 'Delayed';
      default:
        return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    return priority === 'high'
      ? 'bg-red-100 text-red-800 hover:bg-red-100'
      : 'bg-gray-100 text-gray-800 hover:bg-gray-100';
  };

  const getVehicleStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'available':
        return 'bg-blue-100 text-blue-800';
      case 'maintenance':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'good':
        return 'text-green-600';
      case 'fair':
        return 'text-yellow-600';
      case 'poor':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="p-8">
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Active Deliveries
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <Truck className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.activeDeliveries.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.activeDeliveries.status}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Completed Today
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.completedToday.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.completedToday.onTime}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Today's Revenue
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalRevenue.value}</div>
                <p className="text-xs text-green-600 mt-1 font-medium">
                  {stats.totalRevenue.change} vs yesterday
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Avg Delivery Time
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-orange-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.avgDeliveryTime.value}</div>
                <p className="text-xs text-green-600 mt-1 font-medium">
                  {stats.avgDeliveryTime.status}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Active Routes */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Active Routes</CardTitle>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeRoutes.map((route) => (
                  <div
                    key={route.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <p className="font-semibold text-gray-900">{route.id}</p>
                          <Badge className={getStatusColor(route.status)}>
                            {getStatusText(route.status)}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Truck className="h-4 w-4" />
                            <span>{route.driver} • {route.vehicle}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="h-4 w-4" />
                            <span>Pickup: {route.pickupTime}</span>
                          </div>
                        </div>
                        <div className="mt-2 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="h-4 w-4" />
                            <span className="font-medium">Current: {route.currentStop}</span>
                            <span className="text-gray-400">•</span>
                            <span>ETA: {route.eta}</span>
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-gray-500">
                          Items: {route.items.join(', ')}
                        </div>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Stops Completed</span>
                        <span>{route.completed} of {route.stops}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full transition-all"
                          style={{ width: `${(route.completed / route.stops) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="gap-1">
                        <MapPin className="h-3 w-3" />
                        Track Route
                      </Button>
                      <Button variant="outline" size="sm">
                        Contact Driver
                      </Button>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Pickups & Fleet Status */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Pickups */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Upcoming Pickups</CardTitle>
                <Button variant="ghost" size="sm">
                  Schedule
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingPickups.map((pickup) => (
                    <div
                      key={pickup.id}
                      className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-gray-900">{pickup.farm}</p>
                            {pickup.priority === 'high' && (
                              <Badge className={getPriorityColor(pickup.priority)}>
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                High Priority
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="h-4 w-4" />
                            <span>{pickup.time}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">{pickup.items}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>Deliver to: {pickup.destination}</span>
                      </div>
                      <Button variant="outline" size="sm" className="mt-3 w-full">
                        Assign Driver
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Fleet Status */}
            <Card>
              <CardHeader>
                <CardTitle>Fleet Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {fleetStatus.map((vehicle) => (
                    <div
                      key={vehicle.vehicle}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <Truck className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{vehicle.vehicle}</p>
                          <p className="text-sm text-gray-500">
                            {vehicle.driver || 'No driver assigned'}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="secondary"
                              className={getVehicleStatusColor(vehicle.status)}
                            >
                              {vehicle.status}
                            </Badge>
                            <span className={`text-xs font-medium ${getConditionColor(vehicle.condition)}`}>
                              {vehicle.condition}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">
                          Fuel: {vehicle.fuel}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <Navigation className="h-6 w-6" />
                  <span>Plan Route</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <Package className="h-6 w-6" />
                  <span>View Orders</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <Truck className="h-6 w-6" />
                  <span>Manage Fleet</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <CheckCircle className="h-6 w-6" />
                  <span>Delivery History</span>
                </Button>
              </div>
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
