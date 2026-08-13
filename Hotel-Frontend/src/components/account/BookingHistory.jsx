import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import api from '../../services/api';
import { Link } from 'react-router-dom';
import { useCurrency } from '../../context/CurrencyContext';

const BookingHistory = () => {
  const { formatPrice } = useCurrency();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get('/bookings');
        setBookings(response.data.data.bookings);
      } catch (err) {
        console.error('Failed to fetch bookings', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Upcoming': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-green-50 text-green-700 border-green-200';
      case 'Cancelled': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="text-2xl font-serif text-gray-900 mb-1">My Bookings</h3>
          <p className="text-sm text-gray-500">View and manage your reservations.</p>
        </div>
      </div>

      <div className="space-y-4">
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div key={booking._id} className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                  <span className="text-sm text-gray-500 font-medium">#{booking._id?.slice(-6)}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">{booking.hotel?.name}</h4>
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <MapPin size={14} className="mr-1 text-[#C19B76]" />
                  {booking.hotel?.location?.city}, {booking.hotel?.location?.country}
                </div>

                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Calendar size={14} className="mr-2 text-gray-400" />
                    <span className="font-medium">{new Date(booking.checkInDate).toLocaleDateString()}</span>
                    <span className="mx-2 text-gray-300">-</span>
                    <span className="font-medium">{new Date(booking.checkOutDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <CreditCard size={14} className="mr-2 text-gray-400" />
                    <span className="font-medium">{formatPrice(booking.totalPrice)}</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
                <button className="px-5 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg text-sm font-medium border border-gray-200 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-100 border-dashed">
            <Calendar className="mx-auto h-12 w-12 text-gray-300 mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No bookings yet</h3>
            <p className="text-gray-500 mb-4">You haven't made any reservations with us.</p>
            <Link to="/hotels" className="inline-flex items-center justify-center px-6 py-2.5 bg-[#C19B76] text-white rounded-lg hover:bg-[#a88562] transition-colors font-medium">
              Explore Hotels
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;
