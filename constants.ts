import { Category, Service, City, ServiceProvider } from './types';

export const CITIES: City[] = ['Guwahati', 'Jorhat', 'Dibrugarh', 'Tezpur', 'Silchar'];

export const CATEGORIES: Category[] = [
  { id: 'ac', name: 'AC & Appliance', iconName: 'ThermometerSnowflake', color: 'bg-blue-100 text-blue-600' },
  { id: 'cleaning', name: 'Cleaning', iconName: 'Sparkles', color: 'bg-teal-100 text-teal-600' },
  { id: 'electrician', name: 'Electrician', iconName: 'Zap', color: 'bg-yellow-100 text-yellow-600' },
  { id: 'plumber', name: 'Plumber', iconName: 'Wrench', color: 'bg-cyan-100 text-cyan-600' },
  { id: 'salon', name: 'Salon', iconName: 'Scissors', color: 'bg-pink-100 text-pink-600' },
];

export const PROVIDERS: ServiceProvider[] = [
  {
    id: 'p1',
    name: 'Bipul Kalita',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 4.9,
    jobsCompleted: 342,
    specialty: 'Senior Technician',
    badge: 'Top Rated',
    categoryIds: ['ac', 'electrician']
  },
  {
    id: 'p2',
    name: 'Junmoni Saikia',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 4.8,
    jobsCompleted: 215,
    specialty: 'Cleaning Expert',
    badge: 'Verified',
    categoryIds: ['cleaning']
  },
  {
    id: 'p3',
    name: 'Haren Gogoi',
    photo: 'https://randomuser.me/api/portraits/men/45.jpg',
    rating: 4.7,
    jobsCompleted: 150,
    specialty: 'Plumbing Specialist',
    categoryIds: ['plumber']
  },
  {
    id: 'p4',
    name: 'Priya Sharma',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 4.9,
    jobsCompleted: 520,
    specialty: 'Senior Stylist',
    badge: 'Elite',
    categoryIds: ['salon']
  }
];

export const SERVICES: Service[] = [
  // AC Services
  {
    id: 'ac-1',
    categoryId: 'ac',
    name: 'AC Split Service - Foam Jet',
    description: 'Deep cleaning of cooling coil with foam jet technology. Recommended for Assam humidity.',
    price: 599,
    rating: 4.8,
    image: 'https://picsum.photos/400/300?random=1',
    isBestseller: true,
  },
  {
    id: 'ac-2',
    categoryId: 'ac',
    name: 'AC Gas Refill (R32)',
    description: 'Complete vacuuming and gas refill. 30 days warranty.',
    price: 2499,
    rating: 4.6,
    image: 'https://picsum.photos/400/300?random=2',
  },
  // Cleaning
  {
    id: 'cl-1',
    categoryId: 'cleaning',
    name: 'Overhead Water Tank Cleaning',
    description: '6-step mechanized cleaning. Essential for removing iron deposits common in local water.',
    price: 999,
    rating: 4.9,
    image: 'https://picsum.photos/400/300?random=3',
    isBestseller: true,
  },
  {
    id: 'cl-2',
    categoryId: 'cleaning',
    name: 'Full Home Deep Cleaning',
    description: 'Includes floor, kitchen, bathroom, and cobweb removal.',
    price: 3499,
    rating: 4.7,
    image: 'https://picsum.photos/400/300?random=4',
  },
  // Electrician
  {
    id: 'el-1',
    categoryId: 'electrician',
    name: 'Inverter Installation/Repair',
    description: 'Expert diagnostics for luminous and microtek inverters.',
    price: 299,
    rating: 4.5,
    image: 'https://picsum.photos/400/300?random=5',
  },
  {
    id: 'el-2',
    categoryId: 'electrician',
    name: 'Fan Repair & Installation',
    description: 'Ceiling and exhaust fan mounting.',
    price: 149,
    rating: 4.3,
    image: 'https://picsum.photos/400/300?random=6',
  },
  // Plumber
  {
    id: 'pl-1',
    categoryId: 'plumber',
    name: 'Water Pump Installation',
    description: 'Installation of Tullu/Submersible pumps. Critical for ground floor water supply.',
    price: 499,
    rating: 4.6,
    image: 'https://picsum.photos/400/300?random=7',
  },
  {
    id: 'pl-2',
    categoryId: 'plumber',
    name: 'Tap & Mixer Repair',
    description: 'Fixing leakage and washers.',
    price: 199,
    rating: 4.2,
    image: 'https://picsum.photos/400/300?random=8',
  },
  // Salon
  {
    id: 'sa-1',
    categoryId: 'salon',
    name: 'Men\'s Haircut & Massage',
    description: 'Professional grooming at home.',
    price: 399,
    rating: 4.7,
    image: 'https://picsum.photos/400/300?random=9',
  },
   {
    id: 'sa-2',
    categoryId: 'salon',
    name: 'Fruit Facial (Women)',
    description: 'Natural glow facial suitable for all skin types.',
    price: 899,
    rating: 4.8,
    image: 'https://picsum.photos/400/300?random=10',
    isBestseller: true,
  },
];