"use client";

import { useEffect, useState } from "react";
import { useAppSelector } from "@/lib/store/hooks";
import { sellerAPI } from "@/app/api/seller";
import { toast } from "sonner";
import { User, Mail, Phone, MapPin, Edit2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SellerProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  stats: {
    totalProducts: number;
    totalOrders: number;
    totalRevenue: string;
  };
}

const AdminProfile = () => {
  const [profile, setProfile] = useState<SellerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const sellerId = 1; // Replace with actual seller ID from auth
      const response = await sellerAPI.getProfile(sellerId);
      setProfile(response.seller);
      setFormData({
        name: response.seller.name,
        phone: response.seller.phone,
        address: response.seller.address,
      });
    } catch (error: any) {
      toast.error("Failed to load profile", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      const sellerId = 1; // Replace with actual seller ID
      await sellerAPI.updateProfile(sellerId, formData);
      toast.success("Profile updated successfully");
      setEditing(false);
      fetchProfile();
    } catch (error: any) {
      toast.error("Failed to update profile", { description: error.message });
    }
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({
        name: profile.name,
        phone: profile.phone,
        address: profile.address,
      });
    }
    setEditing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Profile</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your seller account information
          </p>
        </div>
        {!editing && (
          <Button onClick={() => setEditing(true)}>
            <Edit2 className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      {/* Profile Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <p className="text-blue-100 text-sm">Total Products</p>
          <p className="text-3xl font-bold mt-2">{profile?.stats.totalProducts || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <p className="text-green-100 text-sm">Total Orders</p>
          <p className="text-3xl font-bold mt-2">{profile?.stats.totalOrders || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <p className="text-purple-100 text-sm">Total Revenue</p>
          <p className="text-3xl font-bold mt-2">${profile?.stats.totalRevenue || '0.00'}</p>
        </div>
      </div>

      {/* Profile Information */}
      <div className="bg-white dark:bg-[#1C1C1E] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Account Information
        </h2>

        <div className="space-y-6">
          {/* Name */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <User className="h-4 w-4 mr-2" />
              Full Name
            </label>
            {editing ? (
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
              />
            ) : (
              <p className="text-gray-900 dark:text-white">{profile?.name}</p>
            )}
          </div>

          {/* Email (Read-only) */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <Mail className="h-4 w-4 mr-2" />
              Email Address
            </label>
            <p className="text-gray-500 dark:text-gray-400">{profile?.email}</p>
            <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
          </div>

          {/* Phone */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <Phone className="h-4 w-4 mr-2" />
              Phone Number
            </label>
            {editing ? (
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter your phone number"
              />
            ) : (
              <p className="text-gray-900 dark:text-white">{profile?.phone}</p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <MapPin className="h-4 w-4 mr-2" />
              Store Address
            </label>
            {editing ? (
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter your store address"
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            ) : (
              <p className="text-gray-900 dark:text-white">{profile?.address}</p>
            )}
          </div>

          {/* Action Buttons */}
          {editing && (
            <div className="flex gap-3 pt-4">
              <Button onClick={handleUpdate} className="flex-1 sm:flex-none">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
