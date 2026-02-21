/**
 * @module pages/customer/MyBookings
 * @description Customer bookings list page.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { bookingsAPI } from '../../api/bookings.api';
import Loading from '../../components/Loading';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const fetchBookings = async () => {
    try {
      const params = {};
      if (filter) params.status = filter;
      const res = await bookingsAPI.getMyBookings(params);
      setBookings(res.data.data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const statusFilters = ['', 'pending', 'confirmed', 'in_progress', 'completed', 'cancelled'];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-[28px] font-bold tracking-tight text-apple-gray-900 mb-1">
          My Bookings
        </h1>
        <p className="text-[15px] text-apple-gray-500 mb-6">Track and manage your bookings</p>
      </motion.div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
              filter === s
                ? 'bg-apple-blue text-white'
                : 'bg-apple-gray-100 text-apple-gray-600 hover:bg-apple-gray-200'
            }`}
          >
            {s ? s.replace('_', ' ') : 'All'}
          </button>
        ))}
      </div>

      {loading ? (
        <Loading />
      ) : bookings.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-[48px] mb-3">📅</p>
          <h3 className="text-[17px] font-semibold text-apple-gray-900 mb-1">No bookings found</h3>
          <p className="text-[14px] text-apple-gray-500">Your bookings will appear here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking, i) => (
            <motion.div
              key={booking._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link to={`/customer/bookings/${booking._id}`} className="glass-card p-5 block no-underline">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`apple-badge text-[11px] status-${booking.status}`}>
                        {booking.status.replace('_', ' ')}
                      </span>
                    </div>
                    <h3 className="text-[16px] font-semibold text-apple-gray-900 mb-1">
                      {booking.service?.title}
                    </h3>
                    <div className="flex items-center gap-4 text-[12px] text-apple-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {booking.service?.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {booking.scheduledTime}
                      </span>
                    </div>
                    <p className="text-[13px] text-apple-gray-500 mt-2">
                      Provider: <span className="font-medium text-apple-gray-700">{booking.provider?.name}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[20px] font-bold text-apple-gray-900">${booking.price}</p>
                    <p className="text-[11px] text-apple-gray-400">
                      {new Date(booking.scheduledDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                    {booking.rating && (
                      <div className="flex items-center gap-1 mt-1 justify-end">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-[12px] font-medium">{booking.rating.score}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
