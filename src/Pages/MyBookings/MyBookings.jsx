import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('bookings');
    if (stored) {
      setBookings(JSON.parse(stored));
    }
  }, []);

  const handleCancel = (id) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
  };

  if (bookings.length === 0) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold mb-4">No Bookings Found</h2>
        <Link to="/">
          <button className="btn btn-primary px-6 py-2 rounded-lg">Go to Homepage</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <h1 className='text-4xl text-center mt-10'>My Today Appointments </h1>
        <p className='text-center p-5'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>

        {bookings.length > 0 && (
            <div className="mt-10">
                <h2 className="text-2xl font-bold text-center mb-4">Consultation Fee Chart</h2>
                <ResponsiveContainer width={500} height={500}>
                <BarChart data={bookings} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="lawyerName" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="consultationFee" fill="#4ade80" />
                </BarChart>
                </ResponsiveContainer>
            </div>
     )}
      {bookings.map(({ id, lawyerName, consultationFee, specialization}) => (
        <div key={id} className=" bg-white p-4 rounded-xl space-y-3 shadow">
          <h3 className="text-xl font-bold">{lawyerName}</h3>
          <div className="flex justify-between ">
            
            <p>{specialization}</p>
            <p>Appointment Fee :  ${consultationFee}</p>
          </div>
          <button onClick={() =>
                { handleCancel(id); 
                    toast.info(`Cancelled appointment with ${lawyerName}`);
                }}
                className="btn btn-error w-full text-white px-3 py-2 rounded-2xl"> Cancel Appointment
            </button>
        </div>
      ))}
    </div>
  );
};

export default MyBookings;

