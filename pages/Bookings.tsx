import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Calendar, Trash2, ArrowRight, CheckCircle2, XCircle, AlertCircle, Loader2, ChevronRight, CheckCheck } from 'lucide-react';
import { useApp } from '../context/Store';
import { ActiveBooking } from '../types';

const StatusBadge = ({ status }: { status: ActiveBooking['status'] }) => {
  switch (status) {
    case 'confirmed':
      return (
        <span className="bg-green-50 text-green-600 text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider border border-green-100 flex items-center shadow-sm">
          <CheckCircle2 size={12} className="mr-1.5" />
          Confirmed
        </span>
      );
    case 'in_progress':
      return (
        <span className="bg-blue-50 text-blue-600 text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider border border-blue-100 flex items-center shadow-sm">
          <Loader2 size={12} className="mr-1.5 animate-spin" />
          In Progress
        </span>
      );
    case 'completed':
      return (
        <span className="bg-slate-100 text-slate-500 text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider border border-slate-200 flex items-center">
          <CheckCheck size={12} className="mr-1.5" />
          Completed
        </span>
      );
    case 'cancelled':
      return (
        <span className="bg-red-50 text-red-500 text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider border border-red-100 flex items-center">
          <XCircle size={12} className="mr-1.5" />
          Cancelled
        </span>
      );
    default:
      return null;
  }
};

export const BookingsPage = () => {
  const [activeTab, setActiveTab] = useState<'active' | 'saved'>('active');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  
  const { activeBookings, savedBookings, removeSavedBooking, cancelBooking } = useApp();
  const navigate = useNavigate();

  const handleResumeBooking = (savedBooking: any) => {
    navigate('/booking', { state: { savedBooking: savedBooking, serviceId: savedBooking.service.id } });
  };

  const initiateCancel = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedBookingId(id);
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    if (selectedBookingId) {
      cancelBooking(selectedBookingId);
      setShowCancelModal(false);
      setSelectedBookingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-28 max-w-md mx-auto shadow-2xl shadow-slate-200 border-x border-slate-100 relative">
      <div className="bg-white/80 backdrop-blur-xl px-5 pt-8 pb-4 sticky top-0 z-20 border-b border-slate-100">
        <h1 className="text-xl font-extrabold text-slate-900 mb-5 tracking-tight">My Bookings</h1>
        <div className="flex p-1 bg-slate-100 rounded-xl relative">
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-300 z-10 ${activeTab === 'active' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Active
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-300 z-10 ${activeTab === 'saved' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Saved
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4 animate-slide-up">
        {activeTab === 'active' ? (
          activeBookings.length === 0 ? (
             <div className="flex flex-col items-center justify-center pt-24 opacity-50">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                  <Calendar size={32} className="text-slate-400" />
                </div>
                <p className="font-bold text-slate-600 text-lg mb-1">No bookings yet</p>
                <p className="text-slate-400 text-sm mb-6">Looks like you haven't booked any services.</p>
                <button onClick={() => navigate('/')} className="bg-teal-600 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-teal-500/30 hover:bg-teal-700 transition-colors">Book a Service</button>
             </div>
          ) : (
             activeBookings.slice().reverse().map((booking, idx) => { // Show newest first
               const isCancelled = booking.status === 'cancelled';
               const isCompleted = booking.status === 'completed';
               
               return (
                <div key={idx} className={`bg-white p-5 rounded-[1.5rem] shadow-sm border transition-all duration-300 group hover:shadow-md ${isCancelled ? 'border-slate-100 bg-slate-50/50' : 'border-slate-100 hover:border-teal-100'}`}>
                   
                   {/* Header Row */}
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3">
                         <div className="relative">
                            <img src={booking.service.image} className={`w-12 h-12 rounded-xl object-cover shadow-sm ${isCancelled && 'grayscale opacity-60'}`} alt="" />
                            {(!isCancelled && !isCompleted) && <div className="absolute -bottom-1 -right-1 bg-teal-500 w-4 h-4 rounded-full border-2 border-white animate-pulse"></div>}
                         </div>
                         <div>
                            <h3 className={`font-bold text-sm leading-tight mb-0.5 ${isCancelled ? 'text-slate-500' : 'text-slate-900'}`}>{booking.service.name}</h3>
                            <span className="text-[10px] text-slate-400 font-mono">#{booking.id.slice(-8).toUpperCase()}</span>
                         </div>
                      </div>
                      <StatusBadge status={booking.status} />
                   </div>

                   {/* Time & Date Box */}
                   <div className={`flex items-center justify-between p-3.5 rounded-xl border mb-4 ${isCancelled ? 'bg-slate-100 border-transparent opacity-60' : 'bg-slate-50 border-slate-100'}`}>
                      <div className="flex items-center text-xs font-bold text-slate-700">
                          <Calendar size={14} className={`mr-2 ${isCancelled ? 'text-slate-400' : 'text-teal-600'}`} /> 
                          {new Date(booking.slot?.date || '').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="w-px h-4 bg-slate-300/50"></div>
                      <div className="flex items-center text-xs font-bold text-slate-700">
                          <Clock size={14} className={`mr-2 ${isCancelled ? 'text-slate-400' : 'text-teal-600'}`} /> 
                          {booking.slot?.time}
                      </div>
                   </div>
                   
                   {/* Actions */}
                   <div className="flex items-center justify-between">
                     <button className={`text-[11px] font-bold flex items-center transition-colors ${isCancelled ? 'text-slate-400 cursor-not-allowed' : 'text-teal-600 hover:text-teal-700'}`}>
                       VIEW DETAILS <ChevronRight size={12} className="ml-0.5" />
                     </button>
                     
                     {booking.status === 'confirmed' && (
                       <button 
                         onClick={(e) => initiateCancel(booking.id, e)}
                         className="text-[10px] font-bold text-red-500 flex items-center bg-red-50 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors active:scale-95"
                       >
                         Cancel Booking
                       </button>
                     )}
                     
                     {booking.status === 'cancelled' && (
                       <span className="text-[10px] font-medium text-slate-400 italic">
                         Booking cancelled
                       </span>
                     )}
                   </div>
                </div>
             )})
          )
        ) : (
          savedBookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-24 opacity-50">
               <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Clock size={28} className="text-slate-400" />
               </div>
               <p className="font-semibold text-slate-500">No saved items</p>
            </div>
         ) : (
            savedBookings.map(booking => (
              <div key={booking.id} className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-slate-100 flex flex-col group hover:shadow-md transition-shadow">
                 <div className="flex space-x-4 mb-4">
                    <img src={booking.service.image} className="w-20 h-20 rounded-2xl object-cover shadow-sm" />
                    <div className="flex-1 py-1">
                       <h3 className="font-bold text-slate-900 text-sm mb-1 line-clamp-2">{booking.service.name}</h3>
                       <div className="flex items-center mb-2">
                           <p className="text-[10px] font-bold text-slate-500 bg-slate-50 inline-block px-2 py-1 rounded-md border border-slate-100">
                            {booking.slot ? (
                              <span className="flex items-center">
                                <Calendar size={10} className="mr-1" />
                                {new Date(booking.slot.date).toLocaleDateString(undefined, {month:'short', day:'numeric'})} • {booking.slot.time}
                              </span>
                            ) : (
                              <span className="text-slate-400 italic">Date not selected</span>
                            )}
                           </p>
                       </div>
                       <p className="text-sm font-extrabold text-teal-600">₹{booking.service.price}</p>
                    </div>
                 </div>
                 <div className="flex space-x-3">
                    <button 
                      onClick={() => removeSavedBooking(booking.id)}
                      className="w-12 py-3 border border-slate-200 text-slate-400 rounded-xl text-xs font-bold flex items-center justify-center hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleResumeBooking(booking)}
                      className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10 active:scale-[0.98]"
                    >
                      Continue Booking <ArrowRight size={14} className="ml-2" />
                    </button>
                 </div>
              </div>
            ))
         )
        )}
      </div>

      {/* Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
           <div className="bg-white rounded-[2rem] p-6 w-full max-w-xs shadow-2xl animate-slide-up transform transition-all border border-white/50">
              <div className="flex items-center justify-center w-14 h-14 bg-red-50 text-red-500 rounded-full mb-5 mx-auto border-4 border-red-50">
                 <AlertCircle size={28} strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 text-center mb-2 tracking-tight">Cancel Booking?</h3>
              <p className="text-slate-500 text-center text-xs font-medium mb-6 leading-relaxed">
                Are you sure you want to cancel this service? This action cannot be undone and you may lose your slot.
              </p>
              <div className="flex flex-col space-y-3">
                 <button 
                   onClick={confirmCancel}
                   className="w-full py-3.5 bg-red-500 text-white font-bold rounded-2xl shadow-lg shadow-red-500/30 hover:bg-red-600 active:scale-[0.98] transition-all text-sm"
                 >
                   Yes, Cancel Booking
                 </button>
                 <button 
                   onClick={() => setShowCancelModal(false)}
                   className="w-full py-3.5 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 active:scale-[0.98] transition-all text-sm"
                 >
                   No, Keep it
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
