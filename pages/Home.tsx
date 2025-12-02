import React, { useState } from 'react';
import { MapPin, Search, ChevronDown, Sparkles, TrendingUp, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CITIES, CATEGORIES, SERVICES } from '../constants';
import { searchServices } from '../services/geminiService';
import * as Icons from 'lucide-react';

export const HomePage = () => {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    const results = await searchServices(searchQuery);
    setSearchResults(results);
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-28 max-w-md mx-auto shadow-2xl shadow-slate-200 border-x border-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl px-6 pt-6 pb-4 border-b border-slate-100 supports-[backdrop-filter]:bg-white/60">
        <div className="flex items-center justify-between mb-5 animate-fade-in">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-extrabold tracking-widest uppercase mb-0.5">Location</span>
            <div className="flex items-center space-x-1 cursor-pointer group">
              <MapPin className="text-teal-600 w-4 h-4 fill-teal-600/20" />
              <div className="relative">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value as any)}
                  className="appearance-none bg-transparent font-bold text-slate-800 text-lg pr-6 outline-none cursor-pointer tracking-tight"
                >
                  {CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                </select>
                <ChevronDown className="absolute right-0 top-2 w-4 h-4 text-slate-300 pointer-events-none group-hover:text-teal-600 transition-colors" strokeWidth={3} />
              </div>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 shadow-lg shadow-teal-500/20 flex items-center justify-center text-white font-bold text-xs ring-4 ring-slate-50">
            NH
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative group animate-slide-up delay-100">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none transition-colors">
            {isSearching ? (
              <Sparkles className="w-5 h-5 text-teal-500 animate-pulse" />
            ) : (
              <Search className="w-5 h-5 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
            )}
          </div>
          <input
            type="text"
            placeholder="Search 'leaking tap'..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-slate-100/70 border-none rounded-2xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:shadow-lg transition-all outline-none placeholder-slate-400 text-slate-700"
          />
        </form>
      </header>

      {/* Search Results Dropdown */}
      {searchResults.length > 0 && (
        <div className="px-6 mt-4 animate-fade-in relative z-20">
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
             <div className="flex justify-between items-center p-3.5 bg-slate-50/50 border-b border-slate-100">
               <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center">
                 <Sparkles size={12} className="mr-1.5 text-teal-500 fill-teal-500" /> Suggested for you
               </h3>
               <button onClick={() => setSearchResults([])} className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors">CLOSE</button>
             </div>
             {searchResults.map(id => {
               const service = SERVICES.find(s => s.id === id);
               if (!service) return null;
               return (
                 <div key={id} onClick={() => navigate(`/category/${service.categoryId}`)} className="flex items-center p-3.5 border-b border-slate-50 last:border-0 hover:bg-slate-50 cursor-pointer transition-colors group">
                    <img src={service.image} alt="" className="w-10 h-10 rounded-lg object-cover mr-3 shadow-sm group-hover:scale-105 transition-transform" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800">{service.name}</p>
                      <p className="text-[10px] font-semibold text-slate-400">Starting at ₹{service.price}</p>
                    </div>
                    <ArrowRight size={16} className="text-slate-300 group-hover:text-teal-500" />
                 </div>
               )
             })}
          </div>
        </div>
      )}

      {/* Hero Banners */}
      <div className="mt-6 overflow-x-auto no-scrollbar px-6 flex space-x-4 snap-x pb-6 animate-slide-up delay-100">
        <div className="min-w-[88%] snap-center h-48 bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-900 rounded-[2rem] p-7 text-white flex flex-col justify-center relative overflow-hidden shadow-xl shadow-teal-900/20 group cursor-pointer active:scale-[0.98] transition-transform">
          <div className="absolute right-[-20%] top-[-20%] bg-white/10 w-56 h-56 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-500"></div>
          <div className="absolute left-[-10%] bottom-[-20%] bg-emerald-400/30 w-40 h-40 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-3">
                 <span className="text-[10px] font-extrabold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 tracking-wide">NEW</span>
                 <span className="text-[10px] font-bold text-teal-100 tracking-wide">ASSAM SPECIAL</span>
            </div>
            <h2 className="text-2xl font-bold leading-tight mb-2 tracking-tight">Monsoon Proofing<br/>Solutions</h2>
            <p className="text-teal-100/80 text-xs mb-5 font-medium max-w-[80%]">Protect your home walls from heavy rains and mold.</p>
            <button className="bg-white text-teal-900 text-xs font-bold py-3 px-6 rounded-xl shadow-sm hover:bg-teal-50 transition-colors w-fit">Explore Services</button>
          </div>
        </div>
        
        <div className="min-w-[88%] snap-center h-48 bg-gradient-to-br from-indigo-600 via-blue-700 to-blue-900 rounded-[2rem] p-7 text-white flex flex-col justify-center relative overflow-hidden shadow-xl shadow-blue-900/20 group cursor-pointer active:scale-[0.98] transition-transform">
          <div className="absolute right-[-20%] top-[-20%] bg-white/10 w-56 h-56 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-500"></div>
           <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-3">
                 <span className="text-[10px] font-extrabold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 tracking-wide">HOT</span>
            </div>
            <h2 className="text-2xl font-bold leading-tight mb-2 tracking-tight">AC Foam Jet<br/>Service</h2>
            <p className="text-blue-100/80 text-xs mb-5 font-medium max-w-[80%]">Boost cooling efficiency by 2x instantly.</p>
            <button className="bg-white text-blue-900 text-xs font-bold py-3 px-6 rounded-xl shadow-sm hover:bg-blue-50 transition-colors w-fit">Book Now</button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-2 animate-slide-up delay-200">
        <h3 className="text-lg font-bold text-slate-900 mb-5 tracking-tight">Categories</h3>
        <div className="grid grid-cols-4 gap-y-8 gap-x-4">
          {CATEGORIES.map((cat) => {
            const Icon = (Icons as any)[cat.iconName] || Icons.HelpCircle;
            return (
              <div
                key={cat.id}
                onClick={() => navigate(`/category/${cat.id}`)}
                className="flex flex-col items-center space-y-3 cursor-pointer group"
              >
                <div className={`w-[4.2rem] h-[4.2rem] rounded-2xl ${cat.color} bg-opacity-10 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 border border-transparent group-hover:border-slate-100`}>
                  <Icon size={24} strokeWidth={2} className={`${cat.color.split(' ')[1]} opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-transform`} />
                </div>
                <span className="text-[11px] font-bold text-slate-600 text-center leading-tight px-1 group-hover:text-slate-900 transition-colors">{cat.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Most Booked */}
      <div className="px-6 mt-12 animate-slide-up delay-200">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-slate-900 flex items-center tracking-tight">
            <TrendingUp size={20} className="mr-2 text-teal-600 fill-teal-100" />
            Trending Nearby
          </h3>
          <span className="text-xs font-bold text-teal-600 hover:text-teal-700 cursor-pointer">View all</span>
        </div>
        <div className="space-y-5">
          {SERVICES.filter(s => s.isBestseller).map(service => (
            <div 
              key={service.id} 
              onClick={() => navigate(`/category/${service.categoryId}`)} 
              className="bg-white p-3.5 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex space-x-4 active:scale-[0.98] transition-transform group hover:border-teal-100"
            >
              <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden rounded-2xl">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-lg text-[10px] font-bold text-slate-800 shadow-sm flex items-center border border-white/20">
                  <Star size={10} className="mr-1 fill-yellow-400 text-yellow-400" /> {service.rating}
                </div>
              </div>
              <div className="flex-1 py-1 flex flex-col justify-between">
                 <div>
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug mb-1">{service.name}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{service.description}</p>
                 </div>
                 <div className="flex items-center justify-between mt-3">
                    <p className="text-base font-extrabold text-slate-900">₹{service.price}</p>
                    <button className="bg-slate-900 text-white text-[10px] font-bold px-4 py-2 rounded-xl shadow-lg shadow-slate-900/20 group-hover:bg-teal-600 group-hover:shadow-teal-500/30 transition-all">Add</button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};