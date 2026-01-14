"use client";

import AdminGuard from "@/components/AdminGuard";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { logout } from "@/lib/store/features/authSlice";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  ShoppingCart, 
  User, 
  LogOut,
  Menu,
  X,
  Package,
  PlusCircle
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAppSelector((state) => state.auth);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You will be logged out of your admin session.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, log out!'
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logout());
        router.push("/Get-Started");
        Swal.fire({
           title: "Logged Out!",
           text: "You have been logged out successfully.",
           icon: "success"
        });
      }
    });
  };

  const navItems = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    // { label: "Customer", href: "/admin/customer", icon: Users },
    { label: "Category", href: "/admin/category-product", icon: ShoppingBag },
    { label: "Product", href: "/admin/product", icon: Package },
    { label: "Add Product", href: "/admin/add-product", icon: PlusCircle },
    { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
    { label: "Profile", href: "/admin/profile", icon: User },
  ];

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-gray-50 dark:bg-black">
        {/* Sidebar */}
        <aside 
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[#1C1C1E] shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } lg:static lg:block`}
        >
          <div className="flex h-16 items-center justify-between px-6 border-b border-gray-100 dark:border-gray-800">
            <h1 className="text-xl font-bold text-indigo-600 dark:text-white">Ecommerce</h1>
            <button 
              className="lg:hidden text-gray-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-4 space-y-1">
             <div className="px-4 py-2 mb-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Menu</p>
             </div>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 font-medium" 
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon className={`h-5 w-5 ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-400"}`} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="absolute bottom-0 w-full p-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1C1C1E]">
            <div className="flex items-center gap-3 px-4 py-3 mb-2">
              <div className="h-8 w-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-bold">
                 {user?.name?.[0] || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {user?.email || 'email@example.com'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors duration-200"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="h-16 bg-white dark:bg-[#1C1C1E] border-b border-gray-100 dark:border-gray-800 flex items-center justify-between px-4 sticky top-0 z-40 lg:hidden">
             <div className="flex items-center gap-4">
               <button 
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="p-2 -ml-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
               >
                  <Menu className="h-6 w-6" />
               </button>
               <span className="font-semibold text-gray-900 dark:text-white">Admin Panel</span>
             </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
        
        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </div>
    </AdminGuard>
  );
}
