export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  isBestseller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Lucide icon name
  color: string;
}

export interface BookingSlot {
  date: Date;
  time: string; // "09:00 AM"
}

export interface SavedBooking {
  id: string;
  service: Service;
  slot: BookingSlot | null;
  savedAt: number;
}

export interface ActiveBooking extends SavedBooking {
  status: 'confirmed' | 'completed' | 'cancelled' | 'in_progress';
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  photo: string;
  rating: number;
  jobsCompleted: number;
  specialty: string;
  badge?: string;
  categoryIds: string[];
}

export type City = 'Guwahati' | 'Jorhat' | 'Dibrugarh' | 'Tezpur' | 'Silchar';