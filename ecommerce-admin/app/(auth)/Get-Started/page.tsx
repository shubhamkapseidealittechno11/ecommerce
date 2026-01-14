"use client";

import React, { useState, useEffect } from 'react';
import Login from '@/components/Login';
import Signup from '@/components/Signup';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/store/hooks';

export default function GetStarted() {
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/admin/dashboard');
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen w-full flex bg-gray-50 dark:bg-black">
      {/* Left Side - Hero/Branding (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 bg-indigo-600 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700 opacity-90"></div>
        
        <div className="relative z-10 max-w-lg text-white">
          <h1 className="text-5xl font-bold mb-6">Manage your E-commerce Empire</h1>
          <p className="text-xl text-indigo-100 mb-8">
            A powerful, intuitive admin dashboard to track sales, manage inventory, and grow your business.
          </p>
          
          <div className="grid grid-cols-2 gap-6 text-sm font-medium text-indigo-100">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Real-time Analytics
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Fast Performance
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure & Reliable
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Easy Management
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md space-y-8">
          
          {/* Mobile Logo/Title (Visible only on mobile/tablet) */}
          <div className="lg:hidden text-center mb-8">
             <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Ecommerce Admin</h1>
          </div>

          {/* Toggle Switch */}
          <div className="bg-gray-100 dark:bg-gray-900 p-1 rounded-xl flex relative">
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white dark:bg-[#1C1C1E] rounded-lg shadow-sm transition-all duration-300 ease-in-out transform ${isLogin ? 'translate-x-0' : 'translate-x-full left-[4px]'}`}
            ></div>
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 relative z-10 py-2.5 text-sm font-medium transition-colors duration-200 ${isLogin ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              Log In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 relative z-10 py-2.5 text-sm font-medium transition-colors duration-200 ${!isLogin ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              Sign Up
            </button>
          </div>

          {/* Form Content */}
          <div className="mt-8 bg-white dark:bg-[#1C1C1E] px-6 py-8 rounded-2xl shadow-xl ring-1 ring-gray-900/5 dark:ring-white/10">
             {isLogin ? <Login /> : <Signup />}
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            By continuing, you agree to our{' '}
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
