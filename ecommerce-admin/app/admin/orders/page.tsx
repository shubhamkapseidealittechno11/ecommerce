"use client";

import { useEffect, useState } from "react";
import { orderAPI, ORDER_STATUSES, type OrderStatus } from "@/app/api/order";
import { toast } from "sonner";
import { Package, Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Order {
  id: number;
  totalAmount: string;
  status: string;
  shippingAddress: string;
  createdAt: string;
  customer: { name: string; email: string };
}

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const sellerId = 1; // Replace with actual seller ID
      const response = await orderAPI.getSellerOrders(sellerId);
      
      let filteredOrders = response.orders || [];
      if (statusFilter !== "all") {
        filteredOrders = filteredOrders.filter((o: Order) => o.status === statusFilter);
      }
      
      setOrders(filteredOrders);
    } catch (error: any) {
      toast.error("Failed to load orders", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId: number, newStatus: OrderStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus);
      toast.success("Order status updated successfully");
      fetchOrders();
      setSelectedOrder(null);
    } catch (error: any) {
      toast.error("Failed to update status", { description: error.message });
    }
  };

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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Orders</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your orders and update their status
        </p>
      </div>

      {/* Filter */}
      <div className="bg-white dark:bg-[#1C1C1E] rounded-xl shadow-sm p-4 border border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">All Orders</option>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status} className="capitalize">
                {status}
              </option>
            ))}
          </select>
          <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
            ({orders.length} orders)
          </span>
        </div>
      </div>

      {/* Orders List */}
      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white dark:bg-[#1C1C1E] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      Order #{order.id}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Customer:</span> {order.customer?.name}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Email:</span> {order.customer?.email}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Total:</span> ${parseFloat(order.totalAmount).toFixed(2)}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Date:</span> {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  {order.shippingAddress && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium">Shipping to:</span> {order.shippingAddress}
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#1C1C1E] rounded-xl shadow-sm p-12 text-center border border-gray-100 dark:border-gray-800">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            {statusFilter === "all" ? "No orders yet" : `No ${statusFilter} orders`}
          </p>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#1C1C1E] rounded-xl p-6 max-w-2xl w-full my-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Order #{selectedOrder.id} Details
            </h3>

            {/* Order Info */}
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Customer Information</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Name:</span> {selectedOrder.customer?.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Email:</span> {selectedOrder.customer?.email}
                </p>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Order Information</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Total Amount:</span> ${parseFloat(selectedOrder.totalAmount).toFixed(2)}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Status:</span> <span className="capitalize">{selectedOrder.status}</span>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Date:</span> {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
                {selectedOrder.shippingAddress && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    <span className="font-medium">Shipping Address:</span><br />
                    {selectedOrder.shippingAddress}
                  </p>
                )}
              </div>
            </div>

            {/* Update Status */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Update Status
              </label>
              <select
                defaultValue={selectedOrder.status}
                onChange={(e) => handleStatusUpdate(selectedOrder.id, e.target.value as OrderStatus)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                {ORDER_STATUSES.map((status) => (
                  <option key={status} value={status} className="capitalize">
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end">
              <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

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

export default AdminOrders;