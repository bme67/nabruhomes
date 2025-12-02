import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/Store';
import { SERVICES } from '../constants';

export const CartPage = () => {
  const navigate = useNavigate();
  const { cart, addToCart, removeFromCart, getCartTotal, user } = useApp();

  const cartTotal = getCartTotal(SERVICES);
  const taxes = 49;
  const grandTotal = cartTotal + taxes;

  const handleCheckout = () => {
    if (!user) {
        navigate('/login');
    } else {
        navigate('/booking', { state: { mode: 'cart' } });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 max-w-md mx-auto shadow-2xl shadow-slate-200 border-x border-slate-100">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
            <ShoppingBag size={40} className="text-slate-300" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Your Cart is Empty</h2>
        <p className="text-slate-500 text-center mb-8 text-sm">Looks like you haven't added any services yet.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-slate-900/20 active:scale-95 transition-transform"
        >
          Browse Services
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-32 max-w-md mx-auto shadow-2xl shadow-slate-200 border-x border-slate-100">
       {/* Header */}
       <div className="bg-white/80 backdrop-blur-xl px-4 py-4 flex items-center sticky top-0 z-20 border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 mr-2 text-slate-800 hover:bg-slate-100 rounded-full transition-colors active:scale-95">
          <ArrowLeft size={22} strokeWidth={2.5} />
        </button>
        <h1 className="text-lg font-bold text-slate-900 tracking-tight">Shopping Cart ({cart.length})</h1>
      </div>

      <div className="p-5 space-y-5 animate-slide-up">
        {/* Cart Items */}
        <div className="space-y-4">
            {cart.map(item => {
                const service = SERVICES.find(s => s.id === item.serviceId);
                if (!service) return null;

                return (
                    <div key={item.serviceId} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-start space-x-3">
                        <img src={service.image} alt={service.name} className="w-20 h-20 rounded-xl object-cover" />
                        <div className="flex-1 min-h-[5rem] flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-tight pr-2">{service.name}</h3>
                                <button onClick={() => removeFromCart(service.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1 -mr-1">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                            <div className="flex items-end justify-between mt-2">
                                <span className="font-extrabold text-teal-600">₹{service.price * item.quantity}</span>
                                <div className="flex items-center space-x-3 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">
                                    <button 
                                      onClick={() => removeFromCart(service.id)}
                                      className="w-5 h-5 flex items-center justify-center bg-white rounded-md shadow-sm border border-slate-200 active:scale-90 transition-transform"
                                    >
                                        <Minus size={10} className="text-slate-600" />
                                    </button>
                                    <span className="text-xs font-bold text-slate-900 w-3 text-center">{item.quantity}</span>
                                    <button 
                                      onClick={() => addToCart(service.id)}
                                      className="w-5 h-5 flex items-center justify-center bg-white rounded-md shadow-sm border border-slate-200 active:scale-90 transition-transform"
                                    >
                                        <Plus size={10} className="text-slate-600" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Bill Details */}
        <div className="bg-white rounded-[1.5rem] p-5 border border-slate-100 shadow-sm">
            <h4 className="text-xs font-extrabold text-slate-500 mb-4 uppercase tracking-wider">Bill Summary</h4>
            <div className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">Item Total</span>
                    <span className="text-slate-900 font-bold">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">Taxes & Fees</span>
                    <span className="text-slate-900 font-bold">₹{taxes}</span>
                </div>
                <div className="border-t border-dashed border-slate-200 pt-3 flex justify-between items-end">
                    <span className="text-slate-900 font-bold text-base">Grand Total</span>
                    <span className="text-teal-600 font-extrabold text-xl">₹{grandTotal}</span>
                </div>
            </div>
        </div>

        {/* Info */}
        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-start space-x-3">
             <div className="bg-blue-100 p-1.5 rounded-full text-blue-600 mt-0.5">
                 <ShoppingBag size={14} />
             </div>
             <div>
                 <h5 className="text-xs font-bold text-blue-800 mb-1">Cancellation Policy</h5>
                 <p className="text-[10px] text-blue-600/80 leading-relaxed">
                     Free cancellation if cancelled 2 hours before the scheduled slot. A fee of ₹50 applies thereafter.
                 </p>
             </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 px-5 py-4 safe-pb z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] backdrop-blur-xl bg-white/80">
         <button
           onClick={handleCheckout}
           className="w-full h-12 rounded-2xl bg-slate-900 text-white font-bold text-sm shadow-xl flex items-center justify-center transition-all hover:bg-slate-800 hover:shadow-2xl active:scale-[0.98]"
         >
           Proceed to Checkout <ArrowRight size={16} className="ml-2" />
         </button>
      </div>
    </div>
  );
};