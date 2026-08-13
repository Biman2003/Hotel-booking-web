import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/footer';
import RoomCard from '../components/rooms/RoomCard';
import RoomFilter from '../components/rooms/RoomFilter';
import { Wifi, Tv, Bath, Coffee, Wind, Check } from 'lucide-react';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await api.get('/rooms/all'); // Assuming backend has /rooms/all or /rooms
        setRooms(response.data.data.rooms);
      } catch (err) {
        console.error('Failed to fetch rooms', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />

      {/* Page Header */}
      <section className="relative h-[45vh] w-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat before:content-[''] before:absolute before:inset-0 before:bg-black/50">
        <div className="relative z-10 text-center px-4 mt-16">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-lg leading-tight">
            Exceptional <br/><span className="text-[#D4AF37] italic">Accommodations</span>
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto drop-shadow-md">
            Discover a haven of refined elegance, where every room is meticulously designed for your ultimate comfort.
          </p>
        </div>
      </section>

      {/* Main Content with Filter and Rooms */}
      <div className="max-w-7xl mx-auto px-4 lg:px-20 mt-12 mb-20 flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <RoomFilter />
          </div>
        </aside>

        <main className="w-full lg:w-3/4 space-y-24">
          <div className="flex justify-between items-center -mb-12">
            <p className="text-gray-500">Showing <span className="font-semibold text-gray-900">{rooms.length}</span> luxury rooms</p>
            <select className="border border-gray-200 text-gray-700 py-2 px-4 rounded-md bg-white focus:outline-none focus:border-[#C19B76]">
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Highest Rated</option>
            </select>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
            </div>
          ) : rooms.length > 0 ? (
            rooms.map((room, index) => (
              <RoomCard key={room._id || room.id} room={room} index={index} />
            ))
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-serif text-slate-800">No rooms found.</h3>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Rooms;
