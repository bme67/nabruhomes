import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShieldCheck, Clock, Minus, Plus, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { SERVICES, CATEGORIES } from '../constants';
import { useApp } from '../context/Store';

export const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cart, addToCart, removeFromCart } = useApp();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const category = CATEGORIES.find(c => c.id === id);
  const services = SERVICES.filter(s => s.categoryId === id);

  if (!category) return <div>Category not found</div>;

  const getItemCount = (serviceId: string) => {
    const item = cart.find(i => i.serviceId === serviceId);
    return item ? item.quantity : 0;
  };

  const handleBookNow = (serviceId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('/booking', { state: { serviceId } });
  };

  const handleAddToCart = (service: typeof SERVICES[0]) => {
    addToCart(service.id);
    setToastMsg(`${service.name.substring(0, 20)}${service.name.length > 20 ? '...' : ''} added`);
    setTimeout(() => setToastMsg(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-28 max-w-md mx-auto shadow-2xl shadow-slate-200 border-x border-slate-100 relative">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 py-4 flex items-center justify-between shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mr-2 text-slate-700 hover:bg-slate-100 rounded-full transition-colors active:scale-95">
            <ArrowLeft size={22} strokeWidth={2.5} />
          </button>
          <h1 className="text-lg font-bold text-slate-900 tracking-tight">{category.name}</h1>
        </div>
        <div className={`w-8 h-8 rounded-full ${category.color} bg-opacity-20 flex items-center justify-center`}>
            <div className={`w-2 h-2 rounded-full ${category.color.replace('bg-', 'bg-').replace('text-', 'bg-')}`}></div>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in pointer-events-none">
           <div className="bg-slate-900/95 backdrop-blur-md text-white px-4 py-2.5 rounded-full shadow-xl flex items-center space-x-2.5 border border-white/10">
             <div className="bg-teal-500 rounded-full p-0.5">
               <CheckCircle2 size={12} className="text-white" strokeWidth={3} />
             </div>
             <span className="text-[11px] font-bold tracking-wide">{toastMsg}</span>
           </div>
        </div>
      )}

      {/* Masonry Grid Layout */}
      <div className="p-4 columns-2 gap-4 space-y-4 animate-slide-up">
        {services.map(service => {
          const count = getItemCount(service.id);
          return (
            <div 
              key={service.id} 
              className="break-inside-avoid mb-4 bg-white rounded-[1.2rem] shadow-sm border border-slate-100 overflow-hidden group hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col transform"
            >
              {/* Image Area */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                
                {/* Bestseller Tag */}
                {service.isBestseller && (
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-md shadow-sm border border-white/20">
                    <span className="text-[9px] font-extrabold text-slate-900 uppercase tracking-wider">Hot</span>
                  </div>
                )}
                
                {/* Rating Badge */}
                 <div className="absolute top-2 right-2 flex items-center space-x-0.5 bg-slate-900/80 backdrop-blur-md px-1.5 py-0.5 rounded-md text-white border border-white/10">
                    <Star size={8} fill="#FACC15" className="text-yellow-400" />
                    <span className="text-[9px] font-bold">{service.rating}</span>
                 </div>
              </div>

              {/* Content Area */}
              <div className="p-3 flex-1 flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-1">{service.name}</h3>
                
                <p className="text-[10px] text-slate-500 line-clamp-2 mb-3 font-medium leading-relaxed">{service.description}</p>
                
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-3">
                     <span className="text-sm font-extrabold text-slate-900">₹{service.price}</span>
                     <div className="text-[9px] text-slate-400 font-bold bg-slate-50 px-1.5 py-0.5 rounded flex items-center">
                       <Clock size={8} className="mr-1" /> 45m
                     </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                     {/* Add/Counter Button */}
                     <div className={`flex-1 h-8 rounded-lg flex items-center justify-center border transition-all ${count > 0 ? 'border-teal-100 bg-teal-50' : 'border-slate-100 bg-white'}`}>
                        {count === 0 ? (
                           <button 
                             onClick={() => handleAddToCart(service)} 
                             className="w-full h-full flex items-center justify-center text-teal-700 font-bold text-[10px] uppercase tracking-wider hover:bg-slate-50 rounded-lg transition-colors active:scale-95 active:bg-teal-50"
                           >
                             ADD
                           </button>
                        ) : (
                           <div className="flex items-center justify-between w-full px-1">
                              <button onClick={() => removeFromCart(service.id)} className="p-1 hover:bg-white rounded-md text-teal-700 transition-colors"><Minus size={12} /></button>
                              <span className="text-xs font-bold text-slate-900">{count}</span>
                              <button onClick={() => addToCart(service.id)} className="p-1 hover:bg-white rounded-md text-teal-700 transition-colors"><Plus size={12} /></button>
                           </div>
                        )}
                     </div>
                     
                     {/* Book Now Button */}
                     <button 
                        onClick={(e) => handleBookNow(service.id, e)}
                        className="w-8 h-8 flex-shrink-0 bg-slate-900 text-white rounded-lg flex items-center justify-center shadow-lg shadow-slate-900/20 active:scale-95 transition-transform"
                     >
                       <ShoppingBag size={14} />
                     </button>
                  </div>
                </div>
              </div>
              
              {/* Footer info */}
              <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-center">
                 <ShieldCheck size={10} className="text-teal-500 mr-1" />
                 <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wide">Verified</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};
