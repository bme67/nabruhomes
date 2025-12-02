import React from 'react';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import { AppProvider, useApp } from './context/Store';
import { BottomNav, FloatingCart } from './components/Layout';
import { HomePage } from './pages/Home';
import { CategoryPage } from './pages/Category';
import { BookingPage } from './pages/Booking';
import { BookingsPage } from './pages/Bookings';
import { LoginPage } from './pages/Login';
import { SignupPage } from './pages/Signup';
import { CartPage } from './pages/Cart';
import { ProtectedRoute } from './components/ProtectedRoute';
import { User, LogOut, ChevronRight, Shield, HelpCircle, FileText, Settings } from 'lucide-react';

const Layout = () => {
  return (
    <>
      <Outlet />
      <FloatingCart />
      <BottomNav />
    </>
  );
};

const ProfilePage = () => {
  const { user, logout } = useApp();
  
  const menuItems = [
    { icon: Settings, label: 'Account Settings' },
    { icon: Shield, label: 'Privacy & Security' },
    { icon: HelpCircle, label: 'Help & Support' },
    { icon: FileText, label: 'Terms & Conditions' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24 max-w-md mx-auto shadow-2xl shadow-gray-200">
      <div className="bg-white p-6 pt-12 pb-8 rounded-b-3xl shadow-sm border-b border-gray-100 text-center">
        <div className="w-24 h-24 bg-teal-100 rounded-full mx-auto flex items-center justify-center text-teal-600 mb-4 border-4 border-white shadow-lg">
          <User size={40} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">{user?.name || 'Guest User'}</h2>
        <p className="text-sm text-gray-500 font-medium">{user?.email || 'Please login'}</p>
        <button className="mt-4 text-xs font-bold text-teal-600 bg-teal-50 px-4 py-2 rounded-full">Edit Profile</button>
      </div>

      <div className="px-5 mt-6 space-y-6">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 pl-2">General</h3>
          <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden">
            {menuItems.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer active:bg-gray-100">
                 <div className="flex items-center space-x-3">
                    <div className="bg-gray-100 p-2 rounded-lg text-gray-600">
                      <item.icon size={18} />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                 </div>
                 <ChevronRight size={16} className="text-gray-300" />
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={logout}
          className="w-full bg-white p-4 rounded-2xl shadow-sm flex items-center justify-center text-red-500 font-bold text-sm border border-transparent hover:border-red-100 hover:bg-red-50 transition-colors"
        >
          <LogOut size={18} className="mr-2" /> Logout
        </button>
        
        <p className="text-center text-[10px] text-gray-300 pt-4">Version 1.0.2 • Nabru Homes Assam</p>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes with Layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="category/:id" element={<CategoryPage />} />
            {/* Protected Tab Routes */}
            <Route path="bookings" element={
              <ProtectedRoute>
                <BookingsPage />
              </ProtectedRoute>
            } />
            <Route path="profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Full Screen Pages */}
          <Route path="/booking" element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          } />
          <Route path="/booking-summary-cart" element={<CartPage />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
};

export default App;