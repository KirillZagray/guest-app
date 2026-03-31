'use client';

import { useState, useEffect } from 'react';
import { Hotel, Bed, Utensils, Sparkles, Car, Phone, MapPin, Clock, Star, ChevronRight, User, Menu, X, Heart, Share2, Coffee } from 'lucide-react';

export default function GuestApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [hotel, setHotel] = useState<any>(null);
  const [rooms, setRooms] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const statsRes = await fetch(`${API_URL}/api/stats`);
      const statsData = await statsRes.json();
      setHotel(statsData.hotel);
      const [roomsRes, servicesRes] = await Promise.all([
        fetch(`${API_URL}/api/rooms?hotelId=${statsData.hotel.id}`),
        fetch(`${API_URL}/api/services?hotelId=${statsData.hotel.id}`)
      ]);
      const roomsData = await roomsRes.json();
      const servicesData = await servicesRes.json();
      setRooms(roomsData.data || []);
      setServices(servicesData.data || []);
    } catch (e) {
      setHotel({ name: 'Grand Hotel', address: 'ул. Центральная, 1, Москва', phone: '+7 (495) 123-45-67' });
      setRooms(mockRooms);
      setServices(mockServices);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b sticky top-0 z-40 safe-top">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900">{hotel?.name || 'Grand Hotel'}</h1>
              <p className="text-xs text-slate-500">Приложение гостя</p>
            </div>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b shadow-lg animate-fade-in">
            <nav className="p-2">
              <a href={`tel:${hotel?.phone}`} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg">
                <Phone className="w-5 h-5 text-slate-500" /> Позвонить на ресепшн
              </a>
              <button onClick={() => navigator.share && navigator.share({ title: 'Grand Hotel', url: window.location.href })} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg">
                <Share2 className="w-5 h-5 text-slate-500" /> Поделиться
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        {loading ? <LoadingSkeleton /> : (
          activeTab === 'home' ? <HomeScreen hotel={hotel} rooms={rooms} services={services} /> :
          activeTab === 'rooms' ? <RoomsScreen rooms={rooms} /> :
          activeTab === 'services' ? <ServicesScreen services={services} /> :
          <ProfileScreen hotel={hotel} />
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t bottom-nav z-40">
        <div className="flex items-center justify-around">
          {[
            { id: 'home', icon: Hotel, label: 'Главная' },
            { id: 'rooms', icon: Bed, label: 'Номера' },
            { id: 'services', icon: Utensils, label: 'Услуги' },
            { id: 'profile', icon: User, label: 'Профиль' }
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1 py-2 px-4 ${activeTab === tab.id ? 'text-primary-600' : 'text-slate-500'}`}>
              <tab.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function HomeScreen({ hotel, rooms, services }: any) {
  return (
    <div className="animate-fade-in">
      <div className="relative h-48 bg-gradient-to-br from-primary-500 to-primary-700 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" alt="Hotel" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
          <h2 className="text-2xl font-bold">Добро пожаловать!</h2>
          <p className="text-white/90">Ваш комфорт — наша забота</p>
        </div>
      </div>
      <div className="px-4 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="grid grid-cols-4 gap-2">
            {[{ icon: Bed, label: 'Номера' }, { icon: Utensils, label: 'Room Service' }, { icon: Sparkles, label: 'СПА' }, { icon: Phone, label: 'Ресепшн' }].map(a => (
              <button key={a.label} className="flex flex-col items-center gap-2 p-3 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center"><a.icon className="w-6 h-6" /></div>
                <span className="text-xs font-medium text-slate-600">{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-lg">Доступные номера</h3>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
          {rooms.slice(0, 4).map((room: any) => <RoomCard key={room.id} room={room} compact />)}
        </div>
      </section>
      <section className="px-4 mt-6">
        <h3 className="font-semibold text-lg mb-3">Услуги отеля</h3>
        <div className="grid grid-cols-2 gap-3">
          {services.slice(0, 4).map((s: any) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>
      <section className="px-4 mt-6 mb-4">
        <div className="bg-white rounded-2xl p-4 border">
          <h3 className="font-semibold mb-3">Контакты</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm"><MapPin className="w-4 h-4 text-slate-400" /><span>{hotel?.address}</span></div>
            <div className="flex items-center gap-3 text-sm"><Phone className="w-4 h-4 text-slate-400" /><a href={`tel:${hotel?.phone}`} className="text-primary-600">{hotel?.phone}</a></div>
            <div className="flex items-center gap-3 text-sm"><Clock className="w-4 h-4 text-slate-400" /><span>Ресепшн: 24/7</span></div>
          </div>
        </div>
      </section>
    </div>
  );
}

function RoomsScreen({ rooms }: any) {
  return (
    <div className="px-4 py-4 animate-fade-in">
      <h2 className="text-xl font-bold mb-4">Наши номера</h2>
      <div className="space-y-4">{rooms.map((room: any) => <RoomCard key={room.id} room={room} />)}</div>
    </div>
  );
}

function ServicesScreen({ services }: any) {
  const icons: any = { breakfast: Coffee, room_service: Utensils, spa: Sparkles, transfer: Car, cleaning: Star };
  return (
    <div className="px-4 py-4 animate-fade-in">
      <h2 className="text-xl font-bold mb-4">Услуги отеля</h2>
      <div className="space-y-3">
        {services.map((s: any) => {
          const Icon = icons[s.category] || Star;
          return (
            <div key={s.id} className="bg-white rounded-xl p-4 border flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium">{s.name}</h4>
                <p className="text-sm text-slate-500 truncate">{s.description}</p>
              </div>
              <p className="font-semibold text-primary-600">{s.price > 0 ? formatPrice(s.price) : 'Бесплатно'}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProfileScreen({ hotel }: any) {
  return (
    <div className="px-4 py-4 animate-fade-in">
      <h2 className="text-xl font-bold mb-4">Ваш профиль</h2>
      <div className="bg-white rounded-2xl p-6 border text-center mb-6">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="font-semibold mb-2">Войдите в аккаунт</h3>
        <p className="text-sm text-slate-500 mb-4">Чтобы видеть свои бронирования и заказы</p>
        <button className="w-full bg-primary-600 text-white py-3 rounded-xl font-medium">Войти по номеру телефона</button>
      </div>
      <div className="bg-white rounded-2xl p-4 border">
        <h3 className="font-semibold mb-3">Информация об отеле</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3"><Hotel className="w-5 h-5 text-slate-400" /><span className="text-sm">{hotel?.name}</span></div>
          <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-slate-400" /><span className="text-sm">{hotel?.address}</span></div>
          <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-slate-400" /><a href={`tel:${hotel?.phone}`} className="text-primary-600 text-sm">{hotel?.phone}</a></div>
        </div>
      </div>
    </div>
  );
}

function RoomCard({ room, compact }: any) {
  const images = room.images ? JSON.parse(room.images) : [];
  const mainImage = images[0] || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80';
  const typeLabels: any = { standard: 'Стандарт', deluxe: 'Делюкс', suite: 'Люкс', presidential: 'Президентский' };
  const statusColors: any = { available: 'bg-emerald-100 text-emerald-800', occupied: 'bg-red-100 text-red-800', cleaning: 'bg-amber-100 text-amber-800' };
  const statusLabels: any = { available: 'Свободен', occupied: 'Занят', cleaning: 'Уборка' };

  if (compact) {
    return (
      <div className="flex-shrink-0 w-40 snap-start">
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border">
          <div className="aspect-[4/3]"><img src={mainImage} alt={room.roomNumber} className="w-full h-full object-cover" /></div>
          <div className="p-2">
            <p className="font-medium text-sm">Номер {room.roomNumber}</p>
            <p className="text-xs text-slate-500">{typeLabels[room.roomType]}</p>
            <p className="text-sm font-semibold text-primary-600 mt-1">{formatPrice(room.price)}</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border">
      <div className="aspect-[16/10] relative">
        <img src={mainImage} alt={room.roomNumber} className="w-full h-full object-cover" />
        <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[room.status]}`}>{statusLabels[room.status]}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div><h3 className="font-semibold">Номер {room.roomNumber}</h3><p className="text-sm text-slate-500">{typeLabels[room.roomType]}</p></div>
          <div className="text-right"><p className="font-bold text-primary-600">{formatPrice(room.price)}</p><p className="text-xs text-slate-400">за сутки</p></div>
        </div>
        <div className="flex gap-2 mb-3">
          {room.amenities && JSON.parse(room.amenities).slice(0, 4).map((a: string, i: number) => <span key={i} className="text-xs bg-slate-100 px-2 py-1 rounded">{a}</span>)}
        </div>
        <button className="w-full bg-primary-600 text-white py-2.5 rounded-xl font-medium">Забронировать</button>
      </div>
    </div>
  );
}

function ServiceCard({ service }: any) {
  const icons: any = { breakfast: Coffee, room_service: Utensils, spa: Sparkles, transfer: Car, cleaning: Star };
  const Icon = icons[service.category] || Star;
  return (
    <div className="bg-white rounded-xl p-4 border">
      <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-3"><Icon className="w-5 h-5" /></div>
      <h4 className="font-medium text-sm mb-1">{service.name}</h4>
      <p className="text-primary-600 font-semibold text-sm">{service.price > 0 ? formatPrice(service.price) : 'Бесплатно'}</p>
    </div>
  );
}

function LoadingSkeleton() {
  return <div className="px-4 py-4 space-y-4">{[48, 24, 32, 32].map((h, i) => <div key={i} className="bg-slate-200 animate-pulse rounded-xl" style={{height: h*4}} />)}</div>;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0 }).format(price);
}

const mockRooms = [
  { id: '1', roomNumber: '101', roomType: 'standard', price: 5000, capacity: 2, status: 'available', images: '["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80"]', amenities: '["wifi","tv","кондиционер"]' },
  { id: '2', roomNumber: '201', roomType: 'deluxe', price: 8000, capacity: 3, status: 'available', images: '["https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80"]', amenities: '["wifi","tv","мини-бар","балкон"]' },
];

const mockServices = [
  { id: '1', name: 'Завтрак "Шведский стол"', category: 'breakfast', price: 1500, description: 'Завтрак в ресторане' },
  { id: '2', name: 'Room Service', category: 'room_service', price: 500, description: 'Доставка еды в номер' },
  { id: '3', name: 'СПА-процедуры', category: 'spa', price: 3000, description: 'Массаж, сауна' },
  { id: '4', name: 'Трансфер', category: 'transfer', price: 2500, description: 'Из/в аэропорт' },
];
