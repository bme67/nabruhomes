import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Calendar, User, ShoppingBag, ChevronRight } from 'lucide-react';
import { useApp } from '../context/Store';
import { SERVICES } from '../constants';

export const BottomNav = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-300 ${
      isActive ? 'text-teal-600 scale-105' : 'text-slate-400 hover:text-slate-500'
    }`;

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full bg-white/95 backdrop-blur-xl border-t border-slate-100 safe-pb shadow-[0_-5px_30px_rgba(0,0,0,0.03)]">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2">
        <NavLink to="/" className={navClass}>
          {({ isActive }) => (
            <>
              <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-teal-50' : 'bg-transparent'}`}>
                <Home size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold tracking-tight">Home</span>
            </>
          )}
        </NavLink>
        <NavLink to="/bookings" className={navClass}>
          {({ isActive }) => (
            <>
               <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-teal-50' : 'bg-transparent'}`}>
                <Calendar size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold tracking-tight">Bookings</span>
            </>
          )}
        </NavLink>
        <NavLink to="/profile" className={navClass}>
          {({ isActive }) => (
             <>
               <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-teal-50' : 'bg-transparent'}`}>
                <User size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold tracking-tight">Profile</span>
            </>
          )}
        </NavLink>
      </div>
    </div>
  );
};

export const FloatingCart = () => {
  const { getCartCount, getCartTotal } = useApp();
  const count = getCartCount();
  const total = getCartTotal(SERVICES);
  const navigate = useNavigate();

  if (count === 0) return null;

  return (
    <div className="fixed bottom-24 left-0 right-0 z-40 flex justify-center pointer-events-none animate-slide-up px-6">
      <div
        onClick={() => navigate('/booking-summary-cart')} 
        className="w-full max-w-md bg-slate-900 text-white p-3.5 rounded-full shadow-2xl shadow-slate-900/30 flex justify-between items-center cursor-pointer pointer-events-auto transform transition-all active:scale-[0.97] ring-1 ring-white/10 group"
      >
        <div className="flex items-center space-x-3 pl-1">
          <div className="bg-teal-500 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-inner relative">
             <ShoppingBag size={18} fill="currentColor" className="text-white" />
             <div className="absolute -top-1 -right-1 bg-red-500 w-4 h-4 rounded-full border-2 border-slate-900 flex items-center justify-center">
                <span className="text-[9px] font-bold">{count}</span>
             </div>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider leading-none mb-0.5">Total</span>
            <span className="font-bold text-base leading-none">₹{total}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1 pr-3 pl-4 py-1.5 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors">
          <span className="font-bold text-xs tracking-wide">View Cart</span>
          <ChevronRight size={14} />
        </div>
      </div>
    </div>
  );
};