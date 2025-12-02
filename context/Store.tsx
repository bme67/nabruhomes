import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SavedBooking, Service, ActiveBooking, User } from '../types';

interface CartItem {
  serviceId: string;
  quantity: number;
}

interface AppContextType {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  signup: (name: string, email: string, pass: string) => boolean;
  logout: () => void;
  cart: CartItem[];
  savedBookings: SavedBooking[];
  activeBookings: ActiveBooking[];
  addToCart: (serviceId: string) => void;
  removeFromCart: (serviceId: string) => void;
  clearCart: () => void;
  getCartCount: () => number;
  getCartTotal: (services: Service[]) => number;
  saveBookingForLater: (booking: SavedBooking) => void;
  removeSavedBooking: (id: string) => void;
  confirmBooking: (booking: SavedBooking) => void;
  cancelBooking: (id: string) => void;
  triggerNotification: (title: string, body: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>([]);
  const [activeBookings, setActiveBookings] = useState<ActiveBooking[]>([]);

  // Load data and user from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('nabru_saved_bookings');
    if (saved) setSavedBookings(JSON.parse(saved));
    
    const active = localStorage.getItem('nabru_active_bookings');
    if (active) setActiveBookings(JSON.parse(active));

    const storedUser = localStorage.getItem('nabru_user');
    if (storedUser) setUser(JSON.parse(storedUser));

    const storedCart = localStorage.getItem('nabru_cart');
    if (storedCart) setCart(JSON.parse(storedCart));

    // Request Notification Permission on mount
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('nabru_saved_bookings', JSON.stringify(savedBookings));
  }, [savedBookings]);

  useEffect(() => {
    localStorage.setItem('nabru_active_bookings', JSON.stringify(activeBookings));
  }, [activeBookings]);

  useEffect(() => {
    localStorage.setItem('nabru_cart', JSON.stringify(cart));
  }, [cart]);

  // Check for reminders (Simulated Push Notification)
  useEffect(() => {
    const checkReminders = () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      activeBookings.forEach(booking => {
        if (!booking.slot || booking.status !== 'confirmed') return;
        const bookingDate = new Date(booking.slot.date);
        
        // Simple check: if booking is tomorrow (ignoring precise time for demo simplicity)
        if (bookingDate.getDate() === tomorrow.getDate() && 
            bookingDate.getMonth() === tomorrow.getMonth() &&
            bookingDate.getFullYear() === tomorrow.getFullYear()) {
             // Only trigger if we haven't already today (mocking "once per day" check)
             // In a real PWA, this would be a Service Worker event.
             triggerNotification(
               "Upcoming Booking Reminder", 
               `You have a booking for ${booking.service.name} scheduled for tomorrow at ${booking.slot.time}.`
             );
        }
      });
    };
    
    // Run check 2 seconds after load to simulate incoming push
    const timer = setTimeout(checkReminders, 2000);
    return () => clearTimeout(timer);
  }, [activeBookings]);

  const login = (email: string, pass: string) => {
    const users = JSON.parse(localStorage.getItem('nabru_users_db') || '[]');
    // Mock user db structure: { id, name, email, pass }
    const found = users.find((u: any) => u.email === email && u.pass === pass);
    
    if (found) {
      const userData = { id: found.id, name: found.name, email: found.email };
      setUser(userData);
      localStorage.setItem('nabru_user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, pass: string) => {
    const users = JSON.parse(localStorage.getItem('nabru_users_db') || '[]');
    if (users.find((u: any) => u.email === email)) {
      return false; // User exists
    }
    const newUser = { id: Date.now().toString(), name, email, pass };
    users.push(newUser);
    localStorage.setItem('nabru_users_db', JSON.stringify(users));
    
    // Auto login
    const userData = { id: newUser.id, name: newUser.name, email: newUser.email };
    setUser(userData);
    localStorage.setItem('nabru_user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nabru_user');
  };

  const triggerNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    } else {
      // Fallback for demo or if permission denied
      alert(`${title}\n\n${body}`);
    }
  };

  const addToCart = (serviceId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.serviceId === serviceId);
      if (existing) {
        return prev.map(item => item.serviceId === serviceId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { serviceId, quantity: 1 }];
    });
  };

  const removeFromCart = (serviceId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.serviceId === serviceId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => item.serviceId === serviceId ? { ...item, quantity: item.quantity - 1 } : item);
      }
      return prev.filter(item => item.serviceId !== serviceId);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartCount = () => cart.reduce((acc, item) => acc + item.quantity, 0);

  const getCartTotal = (services: Service[]) => {
    return cart.reduce((acc, item) => {
      const service = services.find(s => s.id === item.serviceId);
      return acc + (service ? service.price * item.quantity : 0);
    }, 0);
  };

  const saveBookingForLater = (booking: SavedBooking) => {
    setSavedBookings(prev => {
       const exists = prev.find(b => b.id === booking.id);
       if (exists) {
         return prev.map(b => b.id === booking.id ? booking : b);
       }
       return [...prev, booking];
    });
  };

  const removeSavedBooking = (id: string) => {
    setSavedBookings(prev => prev.filter(b => b.id !== id));
  };

  const confirmBooking = (booking: SavedBooking) => {
    const newActive: ActiveBooking = { ...booking, status: 'confirmed' };
    setActiveBookings(prev => [...prev, newActive]);
    removeSavedBooking(booking.id);
  };

  const cancelBooking = (id: string) => {
    setActiveBookings(prev => prev.map(b => 
      b.id === id ? { ...b, status: 'cancelled' } : b
    ));
  };

  return (
    <AppContext.Provider value={{
      user,
      login,
      signup,
      logout,
      cart,
      savedBookings,
      activeBookings,
      addToCart,
      removeFromCart,
      clearCart,
      getCartCount,
      getCartTotal,
      saveBookingForLater,
      removeSavedBooking,
      confirmBooking,
      cancelBooking,
      triggerNotification
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};