"use client";

import { useEffect, useState } from "react";
import { useAppSelector } from "@/lib/store/hooks";
import { dashboardAPI } from "@/app/api/dashboard";
import { toast } from "sonner";
import { 
  ShoppingBag, 
  ShoppingCart, 
  DollarSign, 
  Package,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: string;
  ordersByStatus: Array<{ status: string; count: number }>;
  recentOrders: any[];
  products: any[];
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Assuming seller ID is stored in user data
        // You might need to adjust this based on your auth implementation
        const sellerId = 1; // Replace with actual seller ID from auth state
        const response = await dashboardAPI.getSellerStats(sellerId);
        setStats(response.stats);
      } catch (error: any) {
        console.error("Failed to fetch dashboard data:", error);
        toast.error("Failed to load dashboard", {
          description: error.message,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Welcome back, {user?.name || 'Seller'}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Products"
          value={stats?.totalProducts || 0}
          icon={<Package className="h-6 w-6" />}
          color="bg-blue-500"
        />
        <StatCard
          title="Total Orders"
          value={stats?.totalOrders || 0}
          icon={<ShoppingCart className="h-6 w-6" />}
          color="bg-green-500"
        />
        <StatCard
          title="Total Revenue"
          value={`$${stats?.totalRevenue || '0.00'}`}
          icon={<DollarSign className="h-6 w-6" />}
          color="bg-purple-500"
        />
        <StatCard
          title="Active Products"
          value={stats?.products?.filter((p) => p.stock > 0).length || 0}
          icon={<TrendingUp className="h-6 w-6" />}
          color="bg-orange-500"
        />
      </div>

      {/* Orders by Status */}
      <div className="bg-white dark:bg-[#1C1C1E] rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Orders by Status
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats?.ordersByStatus?.map((status: any) => (
            <div
              key={status.status}
              className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-center"
            >
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {status.count}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mt-1">
                {status.status}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white dark:bg-[#1C1C1E] rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Orders
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Order ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentOrders?.slice(0, 5).map((order: any) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                    #{order.id}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                    {order.customer?.name || 'N/A'}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                    ${parseFloat(order.totalAmount).toFixed(2)}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!stats?.recentOrders || stats.recentOrders.length === 0) && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No recent orders
            </div>
          )}
        </div>
      </div>

      {/* Low Stock Alert */}
      {stats?.products && stats.products.filter((p) => p.stock < 5).length > 0 && (
        <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-xl p-4">
          <div className="flex items-start">
            <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-orange-800 dark:text-orange-300">
                Low Stock Alert
              </h3>
              <p className="mt-1 text-sm text-orange-700 dark:text-orange-400">
                {stats.products.filter((p) => p.stock < 5).length} products have low stock (less than 5 units)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Stat Card Component
function StatCard({ title, value, icon, color }: any) {
  return (
    <div className="bg-white dark:bg-[#1C1C1E] rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
            {value}
          </p>
        </div>
        <div className={`${color} p-3 rounded-lg text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Helper function for status colors
function getStatusColor(status: string) {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
    confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    processing: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
    shipped: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300',
    delivered: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

export default AdminDashboard;