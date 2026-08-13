import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/common/Navbar';
import CheckoutForm from '../components/booking/Checkout';
import PaymentForm from '../components/booking/PaymentForm';
import BookingSummary from '../components/booking/BookingSummary';
import { ChevronLeft, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const roomId = searchParams.get('roomId');

  const [room, setRoom] = useState(null);
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { currentUser } = useAuth();

  const [formData, setFormData] = useState({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    specialRequests: '',
    nameOnCard: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        if (!roomId) return;
        const response = await api.get(`/rooms/${roomId}`);
        const fetchedRoom = response.data.data.room;
        setRoom(fetchedRoom);
        
        if (fetchedRoom.hotel) {
          const hotelRes = await api.get(`/hotels/${fetchedRoom.hotel}`);
          setHotel(hotelRes.data.data.hotel);
        }
      } catch (err) {
        console.error('Failed to fetch room/hotel details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [roomId]);

  const handleBooking = async () => {
    try {
      setSubmitting(true);
      
      const checkInDate = new Date();
      checkInDate.setDate(checkInDate.getDate() + 1); // tomorrow
      const checkOutDate = new Date(checkInDate);
      checkOutDate.setDate(checkOutDate.getDate() + 1); // 1 night stay

      // Create Booking
      const bookingRes = await api.post('/bookings', {
        room: room._id,
        checkInDate,
        checkOutDate,
        specialRequests: formData.specialRequests
      });

      const booking = bookingRes.data.data.booking;

      // Process Payment (Simulated for now if payment route isn't fully ready)
      await api.post('/payments/process', {
        bookingId: booking._id,
        amount: room.pricePerNight + Math.round(room.pricePerNight * 0.12) + 50,
        paymentMethod: 'credit_card'
      });

      navigate('/success');
    } catch (err) {
      console.error('Booking failed', err);
      alert(err.response?.data?.message || 'Failed to complete booking');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />

      {/* Header Background */}
      <div className="h-32 bg-slate-900 w-full mt-16 absolute top-0 left-0 z-0"></div>

      <main className="max-w-7xl mx-auto px-4 lg:px-12 pt-24 relative z-10">
        
        {/* Back Link & Title */}
        {/* Back Link & Title */}
        <div className="mb-8">
          <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white mb-2 flex items-center text-sm transition-colors">
            <ChevronLeft size={16} className="mr-1" /> Back to Room Details
          </button>
          <h1 className="text-3xl md:text-4xl font-serif text-white">Complete Your Booking</h1>
        </div>

        {!currentUser && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-between shadow-sm">
            <div className="flex items-center mb-4 sm:mb-0 text-blue-900">
              <LogIn className="w-5 h-5 mr-3 text-blue-600" />
              <div>
                <p className="font-semibold text-sm">Returning guest?</p>
                <p className="text-xs text-blue-700">Sign in to book faster and earn rewards.</p>
              </div>
            </div>
            <Link 
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors w-full sm:w-auto text-center shadow-sm"
            >
              Sign In
            </Link>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column - Forms */}
          <div className="w-full lg:w-2/3 space-y-8">
            <CheckoutForm formData={formData} handleChange={handleChange} isLoggedIn={!!currentUser} />
            <PaymentForm formData={formData} handleChange={handleChange} />
          </div>

          {/* Right Column - Booking Summary (Sticky) */}
          <div className="w-full lg:w-1/3">
            <BookingSummary 
              room={room} 
              hotel={hotel} 
              bookingData={{ nights: 1 }}
              onConfirm={handleBooking}
              loading={submitting}
            />
          </div>

        </div>
      </main>
    </div>
  );
};

export default Checkout;
