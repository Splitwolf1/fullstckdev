'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  ShoppingCart,
  Star,
  Calendar,
  BarChart3,
  PieChart,
  Users
} from 'lucide-react';
import { useState } from 'react';

// Mock analytics data
const revenueData = {
  current: 8542.50,
  previous: 7230.00,
  growth: 18.2,
  thisMonth: [
    { day: 'Mon', amount: 1250 },
    { day: 'Tue', amount: 980 },
    { day: 'Wed', amount: 1430 },
    { day: 'Thu', amount: 1120 },
    { day: 'Fri', amount: 1650 },
    { day: 'Sat', amount: 1320 },
    { day: 'Sun', amount: 792 },
  ]
};

const topProducts = [
  { name: 'Organic Tomatoes', sold: 450, revenue: 2025, trend: 'up', percentage: 12 },
  { name: 'Fresh Lettuce', sold: 380, revenue: 1216, trend: 'up', percentage: 8 },
  { name: 'Baby Carrots', sold: 350, revenue: 980, trend: 'down', percentage: -3 },
  { name: 'Fresh Herbs Mix', sold: 220, revenue: 1760, trend: 'up', percentage: 15 },
  { name: 'Organic Cucumbers', sold: 290, revenue: 1015, trend: 'up', percentage: 5 },
];

const customerStats = [
  { name: 'Fresh Bistro', orders: 24, revenue: 2340, rating: 4.9 },
  { name: 'Green Leaf Restaurant', orders: 18, revenue: 1980, rating: 4.8 },
  { name: 'Farm Table Cafe', orders: 16, revenue: 1650, rating: 4.7 },
  { name: 'Urban Kitchen', orders: 14, revenue: 1420, rating: 5.0 },
  { name: 'Harvest Moon Grill', orders: 12, revenue: 1152, rating: 4.6 },
];

const categoryBreakdown = [
  { category: 'Vegetables', percentage: 42, revenue: 3587.85, color: 'bg-green-500' },
  { category: 'Fruits', percentage: 28, revenue: 2391.90, color: 'bg-orange-500' },
  { category: 'Herbs', percentage: 18, revenue: 1537.65, color: 'bg-purple-500' },
  { category: 'Dairy', percentage: 12, revenue: 1025.10, color: 'bg-blue-500' },
];

export default function FarmerAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7d');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your farm's performance and growth</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">${revenueData.current.toLocaleString()}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">+{revenueData.growth}%</span>
              <span className="text-xs text-gray-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              Total Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">127</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">+8.3%</span>
              <span className="text-xs text-gray-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Active Customers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">23</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">+3</span>
              <span className="text-xs text-gray-500 ml-1">new this month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Star className="h-4 w-4" />
              Avg Rating
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">4.8</div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-sm text-gray-500">Based on 156 reviews</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Revenue Trend
            </CardTitle>
            <CardDescription>Daily revenue for the selected period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueData.thisMonth.map((day, idx) => {
                const maxAmount = Math.max(...revenueData.thisMonth.map(d => d.amount));
                const percentage = (day.amount / maxAmount) * 100;
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-12 text-sm text-gray-600 font-medium">{day.day}</div>
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-full h-8 relative overflow-hidden">
                        <div
                          className="bg-green-500 h-full rounded-full flex items-center justify-end pr-3"
                          style={{ width: `${percentage}%` }}
                        >
                          <span className="text-xs font-semibold text-white">${day.amount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Revenue by Category
            </CardTitle>
            <CardDescription>Product category performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryBreakdown.map((cat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-700">{cat.category}</span>
                    <span className="text-gray-600">${cat.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className={`${cat.color} h-full rounded-full`}
                        style={{ width: `${cat.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                      {cat.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for detailed views */}
      <Tabs defaultValue="products" className="space-y-4">
        <TabsList>
          <TabsTrigger value="products">Top Products</TabsTrigger>
          <TabsTrigger value="customers">Top Customers</TabsTrigger>
        </TabsList>

        {/* Top Products */}
        <TabsContent value="products">
          <Card>
            <CardHeader>
              <CardTitle>Best Selling Products</CardTitle>
              <CardDescription>Your most popular products this period</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full text-green-700 font-bold">
                        #{idx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{product.name}</h4>
                        <p className="text-sm text-gray-500">
                          {product.sold} lbs sold • ${product.revenue.toLocaleString()} revenue
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {product.trend === 'up' ? (
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          +{product.percentage}%
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
                          <TrendingDown className="h-3 w-3 mr-1" />
                          {product.percentage}%
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Top Customers */}
        <TabsContent value="customers">
          <Card>
            <CardHeader>
              <CardTitle>Top Customers</CardTitle>
              <CardDescription>Your most valuable restaurant partners</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customerStats.map((customer, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full text-blue-700 font-bold">
                        #{idx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{customer.name}</h4>
                        <p className="text-sm text-gray-500">
                          {customer.orders} orders • ${customer.revenue.toLocaleString()} spent
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900">{customer.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Insights Card */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-900">
            <TrendingUp className="h-5 w-5" />
            Performance Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-green-900">
          <p>✓ Your revenue is up 18.2% compared to last period - great job!</p>
          <p>✓ Fresh Herbs Mix is trending up by 15% - consider increasing inventory</p>
          <p>✓ Baby Carrots sales are down 3% - you may want to review pricing or quality</p>
          <p>✓ Fresh Bistro is your top customer - consider offering them a loyalty discount</p>
        </CardContent>
      </Card>
    </div>
  );
}
