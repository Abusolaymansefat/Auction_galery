import React from 'react';

const MyBookings = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">📅 Your Booked Appointments</h1>
      <p className="text-gray-600 text-lg">You don't have any appointments yet.</p>
    </div>
  );
};

export default MyBookings;
