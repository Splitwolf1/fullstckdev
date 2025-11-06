import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ShoppingCart,
  Clock,
  MapPin,
  TrendingUp,
  Search,
  Heart,
  Star,
  Package,
} from 'lucide-react';

export default function RestaurantDashboard() {
  // Mock data
  const stats = {
    activeOrders: { value: '5', status: '2 in transit' },
    monthlySpending: { value: '$3,245', change: '+12.5%' },
    suppliers: { value: '12', favorites: '8 favorites' },
    avgDelivery: { value: '45 min', status: 'On time rate: 94%' },
  };

  const activeOrders = [
    {
      id: 'ORD-2001',
      supplier: 'Green Valley Farm',
      items: '15 lbs Tomatoes, 10 lbs Lettuce',
      status: 'in_transit',
      eta: '2:30 PM',
      progress: 75,
    },
    {
      id: 'ORD-2002',
      supplier: 'Sunrise Organics',
      items: '20 lbs Carrots, 5 lbs Herbs',
      status: 'preparing',
      eta: '4:00 PM',
      progress: 40,
    },
    {
      id: 'ORD-2003',
      supplier: 'Fresh Fields Co.',
      items: '8 lbs Strawberries, 12 lbs Potatoes',
      status: 'confirmed',
      eta: 'Tomorrow, 9:00 AM',
      progress: 20,
    },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Organic Tomatoes',
      farm: 'Green Valley Farm',
      price: '$4.50/lb',
      rating: 4.8,
      distance: '12 mi',
      image: '🍅',
      inStock: true,
    },
    {
      id: 2,
      name: 'Fresh Lettuce',
      farm: 'Sunrise Organics',
      price: '$3.20/lb',
      rating: 4.6,
      distance: '8 mi',
      image: '🥬',
      inStock: true,
    },
    {
      id: 3,
      name: 'Sweet Corn',
      farm: 'Harvest Hills',
      price: '$2.80/lb',
      rating: 4.9,
      distance: '15 mi',
      image: '🌽',
      inStock: true,
    },
    {
      id: 4,
      name: 'Bell Peppers',
      farm: 'Green Valley Farm',
      price: '$5.00/lb',
      rating: 4.7,
      distance: '12 mi',
      image: '🫑',
      inStock: false,
    },
  ];

  const topSuppliers = [
    { name: 'Green Valley Farm', orders: 45, rating: 4.9, specialty: 'Vegetables' },
    { name: 'Sunrise Organics', orders: 38, rating: 4.8, specialty: 'Organic Produce' },
    { name: 'Fresh Fields Co.', orders: 32, rating: 4.7, specialty: 'Seasonal Items' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_transit':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'confirmed':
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
      case 'confirmed':
        return 'Confirmed';
      default:
        return status;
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
                  Active Orders
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <ShoppingCart className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.activeOrders.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.activeOrders.status}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Monthly Spending
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.monthlySpending.value}</div>
                <p className="text-xs text-green-600 mt-1 font-medium">
                  {stats.monthlySpending.change} from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Suppliers
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <Heart className="h-4 w-4 text-purple-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.suppliers.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.suppliers.favorites}</p>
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
                <div className="text-2xl font-bold">{stats.avgDelivery.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.avgDelivery.status}</p>
              </CardContent>
            </Card>
          </div>

          {/* Active Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Active Deliveries</CardTitle>
              <Button variant="ghost" size="sm">
                View All Orders
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeOrders.map((order) => (
                  <div
                    key={order.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-gray-900">{order.id}</p>
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusText(order.status)}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 font-medium">{order.supplier}</p>
                        <p className="text-sm text-gray-500 mt-1">{order.items}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>ETA: {order.eta}</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Progress</span>
                        <span>{order.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-600 rounded-full transition-all"
                          style={{ width: `${order.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm" className="gap-1">
                        <MapPin className="h-3 w-3" />
                        Track
                      </Button>
                      <Button variant="outline" size="sm">
                        Contact Supplier
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Featured Products & Top Suppliers */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured Products */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Featured Products</CardTitle>
                  <Button variant="ghost" size="sm">
                    Browse All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {featuredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="text-4xl">{product.image}</div>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-500 mb-2">{product.farm}</p>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{product.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="h-3 w-3" />
                            <span>{product.distance}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-green-600">{product.price}</span>
                          {product.inStock ? (
                            <Button size="sm">Add to Cart</Button>
                          ) : (
                            <Badge variant="secondary">Out of Stock</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Suppliers */}
            <Card>
              <CardHeader>
                <CardTitle>Top Suppliers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topSuppliers.map((supplier, index) => (
                    <div key={supplier.name} className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center font-semibold text-green-700 flex-shrink-0">
                        #{index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{supplier.name}</p>
                        <p className="text-xs text-gray-500">{supplier.specialty}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-medium">{supplier.rating}</span>
                          </div>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-500">{supplier.orders} orders</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      </Button>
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
                  <Search className="h-6 w-6" />
                  <span>Browse Products</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <ShoppingCart className="h-6 w-6" />
                  <span>View Cart</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <Package className="h-6 w-6" />
                  <span>Order History</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <Heart className="h-6 w-6" />
                  <span>Favorite Suppliers</span>
                </Button>
              </div>
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
