import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, CreditCard, Bookmark, ShieldCheck, Star, Info, Briefcase, CheckCircle2, ShoppingBag } from 'lucide-react';
import { SERVICES, PROVIDERS } from '../constants';
import { useApp } from '../context/Store';
import { SavedBooking } from '../types';

export const BookingPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { saveBookingForLater, confirmBooking, triggerNotification, cart, clearCart, user } = useApp();

  // Determine mode: Single service or Cart checkout
  const mode = state?.mode || 'single'; // 'single' | 'cart'
  const isCartCheckout = mode === 'cart';

  // Load service(s)
  const serviceId = state?.serviceId;
  const savedBookingData = state?.savedBooking as SavedBooking | undefined;

  let servicesToBook: any[] = [];
  let totalServicePrice = 0;

  if (isCartCheckout) {
      servicesToBook = cart.map(item => {
          const s = SERVICES.find(ser => ser.id === item.serviceId);
          return s ? { ...s, quantity: item.quantity } : null;
      }).filter(Boolean);
      totalServicePrice = servicesToBook.reduce((acc, s) => acc + (s.price * s.quantity), 0);
  } else {
      const service = SERVICES.find(s => s.id === serviceId) || (savedBookingData ? savedBookingData.service : null);
      if (service) {
          servicesToBook = [{ ...service, quantity: 1 }];
          totalServicePrice = service.price;
      }
  }

  const primaryService = servicesToBook.length > 0 ? servicesToBook[0] : null;

  // State
  const [selectedDate, setSelectedDate] = useState<Date>(savedBookingData?.slot?.date ? new Date(savedBookingData.slot.date) : new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(savedBookingData?.slot?.time || null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Find relevant provider - Strict matching by category
  // If mixed categories in cart, we show a generic "Nabru Expert Team" or just the provider for the first service.
  // For simplicity, we pick a provider matching the first service's category.
  const provider = primaryService ? PROVIDERS.find(p => p.categoryIds.includes(primaryService.categoryId)) : null;

  // Generate next 4 days
  const dates = Array.from({ length: 4 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  // Generate slots 09:00 to 18:00
  const slots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
  ];

  // Logic to determine slot status (Available, Past, Busy)
  const getSlotStatus = (date: Date, time: string) => {
    const today = new Date();
    const isToday = date.getDate() === today.getDate() && 
                    date.getMonth() === today.getMonth() && 
                    date.getFullYear() === today.getFullYear();

    let [t, period] = time.split(' ');
    let h = parseInt(t.split(':')[0]);
    if (period === 'PM' && h !== 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;

    // 1. Check if time is in the past
    if (isToday && h <= today.getHours()) return 'past';

    // 2. Check mock provider availability
    if (provider) {
       const dateKey = date.getDate() + (date.getMonth() * 31);
       const seed = dateKey + time + provider.id;
       let hash = 0;
       for (let i = 0; i < seed.length; i++) {
         hash = ((hash << 5) - hash) + seed.charCodeAt(i);
         hash |= 0;
       }
       if (Math.abs(hash) % 5 === 0) return 'busy'; 
    }

    return 'available';
  };

  const handleSaveForLater = () => {
    if (servicesToBook.length === 0) return;
    
    // Save each item individually
    servicesToBook.forEach(s => {
        const booking: SavedBooking = {
            id: Date.now().toString() + Math.random(),
            service: s,
            slot: selectedTime ? { date: selectedDate, time: selectedTime } : null,
            savedAt: Date.now()
        };
        saveBookingForLater(booking);
    });

    if (isCartCheckout) clearCart();

    alert('Bookings Saved for Later!');
    navigate('/bookings');
  };

  const handleConfirm = () => {
    if (servicesToBook.length === 0 || !selectedTime) return;
    setIsProcessing(true);
    setTimeout(() => {
        
       servicesToBook.forEach(s => {
           // If quantity > 1, strictly we might create multiple bookings or one booking with qty.
           // For this simple schema, we create one booking per unique service type.
           const booking: SavedBooking = {
                id: (savedBookingData?.id || Date.now().toString()) + Math.random(),
                service: s,
                slot: { date: selectedDate, time: selectedTime },
                savedAt: Date.now()
            };
            confirmBooking(booking);
       });

      if (isCartCheckout) clearCart();
      
      triggerNotification(
        "Booking Confirmed!",
        `Your service(s) have been successfully scheduled for ${selectedDate.toDateString()} at ${selectedTime}.`
      );

      setIsProcessing(false);
      setShowSuccess(true);
    }, 1500);
  };

  // Auto-redirect effect
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        navigate('/bookings');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess, navigate]);

  if (servicesToBook.length === 0) return <div className="p-8 text-center">Service details missing. <button onClick={() => navigate('/')} className="text-teal-600 font-bold underline">Go Home</button></div>;

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-teal-600 z-50 flex flex-col items-center justify-center text-white animate-fade-in px-6 text-center">
        <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center mb-8 animate-[bounce_2s_infinite] shadow-2xl shadow-teal-900/20">
           <CheckCircle2 className="w-14 h-14 text-teal-600" strokeWidth={3} />
        </div>
        <h2 className="text-3xl font-extrabold mb-3 tracking-tight">Booking Confirmed!</h2>
        <p className="opacity-90 mb-10 leading-relaxed font-medium max-w-xs mx-auto">
          Your expert {provider ? provider.name.split(' ')[0] : 'team'} has been assigned and will arrive on {selectedDate.toLocaleDateString(undefined, {weekday: 'long', day: 'numeric'})}.
        </p>
        <button onClick={() => navigate('/bookings')} className="bg-white text-teal-700 px-10 py-4 rounded-full font-bold shadow-lg shadow-teal-900/10 active:scale-95 transition-transform text-lg mb-4">View My Bookings</button>
        <p className="text-white/60 text-xs font-semibold animate-pulse">Redirecting shortly...</p>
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
        <h1 className="text-lg font-bold text-slate-900 tracking-tight">Schedule Booking</h1>
      </div>

      <div className="p-4 space-y-4 animate-slide-up">
        {/* Service Summary */}
        <div className="bg-white rounded-[1.5rem] p-4 border border-slate-100 shadow-sm">
            {isCartCheckout && servicesToBook.length > 1 ? (
                 <div>
                    <div className="flex items-center space-x-2 mb-3 pb-3 border-b border-slate-50">
                        <div className="bg-slate-100 p-2 rounded-xl">
                            <ShoppingBag size={20} className="text-slate-600" />
                        </div>
                        <div>
                             <h3 className="font-bold text-slate-900 text-sm">{servicesToBook.length} Services Selected</h3>
                             <p className="text-[10px] text-slate-400 font-bold">Total Bundle</p>
                        </div>
                    </div>
                    <div className="space-y-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
                        {servicesToBook.map((s, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs">
                                <span className="text-slate-600 font-medium truncate w-48">{s.name} <span className="text-slate-400">x{s.quantity}</span></span>
                                <span className="font-bold text-slate-900">₹{s.price * s.quantity}</span>
                            </div>
                        ))}
                    </div>
                 </div>
            ) : (
                <div className="flex space-x-4 items-center">
                    <img src={primaryService.image} className="w-16 h-16 rounded-xl object-cover shadow-sm" alt="" />
                    <div className="flex-1 py-1">
                        <h3 className="font-bold text-slate-900 text-base leading-tight mb-1">{primaryService.name}</h3>
                        <div className="flex items-center space-x-2">
                            <span className="text-teal-600 font-extrabold text-base">₹{primaryService.price * (primaryService.quantity || 1)}</span>
                            {primaryService.quantity > 1 && <span className="text-[10px] text-slate-500 font-bold bg-slate-100 px-1.5 rounded">x{primaryService.quantity}</span>}
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* Provider Profile - Enhanced */}
        {provider && (
            <div className="relative overflow-hidden bg-white border border-slate-100 rounded-[1.5rem] shadow-sm p-4">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full -mr-10 -mt-10 opacity-50 blur-2xl"></div>
                <div className="relative flex items-center space-x-4">
                    <div className="relative">
                        <img 
                            src={provider.photo} 
                            alt={provider.name} 
                            className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-0.5 border-2 border-white">
                            <ShieldCheck size={10} strokeWidth={3} />
                        </div>
                    </div>
                    
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                                    {isCartCheckout && servicesToBook.length > 1 ? "Lead Expert" : "Assigned Expert"}
                                </p>
                                <h4 className="font-bold text-slate-900 text-sm">{provider.name}</h4>
                            </div>
                            <div className="flex items-center bg-teal-50 px-2 py-1 rounded-lg text-teal-700 space-x-1 border border-teal-100">
                                <span className="text-[10px] font-extrabold">{provider.rating}</span>
                                <Star size={10} fill="currentColor" />
                            </div>
                        </div>
                        <div className="flex items-center text-[10px] text-slate-500 font-medium">
                             <span>{provider.jobsCompleted} Jobs Completed</span>
                             <span className="mx-1.5">•</span>
                             <span>{provider.specialty}</span>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Date Picker */}
        <div className="bg-white rounded-[1.5rem] p-5 border border-slate-100 shadow-sm">
            <h4 className="flex items-center text-xs font-extrabold text-slate-500 mb-4 uppercase tracking-wider">
            <Calendar size={14} className="mr-2 text-teal-600" /> Select Date
            </h4>
            <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-1">
            {dates.map((date, idx) => {
                const isSelected = date.toDateString() === selectedDate.toDateString();
                return (
                <div
                    key={idx}
                    onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                    className={`flex-shrink-0 w-[4.5rem] h-20 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border ${
                    isSelected 
                        ? 'border-teal-600 bg-teal-600 text-white shadow-lg shadow-teal-500/30 transform scale-105' 
                        : 'border-slate-100 bg-slate-50/50 text-slate-400 hover:bg-slate-100'
                    }`}
                >
                    <span className={`text-[10px] font-bold uppercase mb-1 ${isSelected ? 'text-teal-100' : 'opacity-70'}`}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <span className="text-xl font-bold">{date.getDate()}</span>
                </div>
                )
            })}
            </div>
        </div>

        {/* Time Slots */}
        <div className="bg-white rounded-[1.5rem] p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
            <h4 className="flex items-center text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                <Clock size={14} className="mr-2 text-teal-600" /> Select Time
            </h4>
            </div>
            
            <div className="grid grid-cols-3 gap-2.5">
            {slots.map(slot => {
                const status = getSlotStatus(selectedDate, slot);
                const isSelected = selectedTime === slot;
                const isAvailable = status === 'available';
                
                let baseClasses = "py-2.5 rounded-xl text-[11px] font-bold border transition-all relative overflow-hidden flex items-center justify-center";
                let stateClasses = "";
                let content = slot;

                if (status === 'past') {
                stateClasses = "bg-slate-50 text-slate-300 border-transparent cursor-not-allowed";
                } else if (status === 'busy') {
                stateClasses = "bg-red-50 text-red-300 border-transparent cursor-not-allowed";
                content = "Busy";
                } else if (isSelected) {
                stateClasses = "bg-slate-900 text-white border-slate-900 shadow-md transform scale-[1.02]";
                } else {
                stateClasses = "bg-white text-slate-600 border-slate-200 hover:border-teal-400 hover:text-teal-600 active:scale-[0.98]";
                }

                return (
                <button
                    key={slot}
                    disabled={!isAvailable}
                    onClick={() => setSelectedTime(slot)}
                    className={`${baseClasses} ${stateClasses}`}
                >
                    {content}
                </button>
                )
            })}
            </div>
        </div>

        {/* Address Mock */}
        <div className="bg-white rounded-[1.5rem] p-5 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-3">
                <h4 className="flex items-center text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                <MapPin size={14} className="mr-2 text-teal-600" /> Address
                </h4>
                <button className="text-[10px] text-teal-600 font-bold hover:underline">CHANGE</button>
            </div>
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/50">
                <div className="flex items-start">
                    <div className="bg-white p-2 rounded-xl mr-3 text-teal-600 shadow-sm">
                        <MapPin size={16} />
                    </div>
                    <div>
                        <h5 className="text-sm font-bold text-slate-900">Home</h5>
                        <p className="text-xs text-slate-500 leading-relaxed mt-1 font-medium">
                        {user ? 'Flat 4B, Greenwood Apts, Zoo Road' : 'Please log in to set address'} <br/>
                        Guwahati, Assam - 781005
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-[1.5rem] p-5 border border-slate-100 shadow-sm">
            <h4 className="flex items-center text-xs font-extrabold text-slate-500 mb-4 uppercase tracking-wider">
            <CreditCard size={14} className="mr-2 text-teal-600" /> Payment Details
            </h4>
            <div className="space-y-3">
            <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Item Total</span>
                <span className="text-slate-900 font-bold">₹{totalServicePrice}</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Taxes & Fees</span>
                <span className="text-slate-900 font-bold">₹49</span>
            </div>
            <div className="border-t border-dashed border-slate-200 pt-3 flex justify-between items-end">
                <span className="text-slate-900 font-bold text-base">Total Pay</span>
                <span className="text-teal-600 font-extrabold text-xl">₹{totalServicePrice + 49}</span>
            </div>
            </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 px-5 py-4 safe-pb z-30 flex items-center space-x-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] backdrop-blur-xl bg-white/80">
         <button 
           onClick={handleSaveForLater}
           className="flex flex-col items-center justify-center min-w-[60px] text-slate-400 hover:text-slate-600 transition-colors group"
         >
           <Bookmark size={22} className="group-hover:scale-110 transition-transform" />
           <span className="text-[10px] font-bold mt-1">Save</span>
         </button>
         <button
           disabled={!selectedTime || isProcessing}
           onClick={handleConfirm}
           className={`flex-1 h-12 rounded-2xl text-white font-bold text-sm shadow-xl flex items-center justify-center transition-all
             ${!selectedTime || isProcessing 
                ? 'bg-slate-300 shadow-none cursor-not-allowed' 
                : 'bg-slate-900 hover:bg-slate-800 hover:shadow-2xl active:scale-[0.98]'}`}
         >
           {isProcessing ? (
             <span className="flex items-center"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></span> Processing</span>
           ) : (
             `Book & Pay ₹${totalServicePrice + 49}`
           )}
         </button>
      </div>
    </div>
  );
};