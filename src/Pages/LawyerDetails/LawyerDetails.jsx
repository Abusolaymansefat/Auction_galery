import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { FaClock } from "react-icons/fa";

const LawyerDetails = () => {
  const lawyer = useLoaderData();
  const navigate = useNavigate();

  const {
    id,
    lawyerName,
    specialization,
    consultationFee,
    image,
    availability,
    yearsExperience,
    lawyerLicense,
    appointmentDay
  } = lawyer;

  const handleBooking = () => {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const alreadyBooked = bookings.find(b => b.id === id);

    if (alreadyBooked) {
      toast.error(`You have already booked an appointment with ${lawyerName}`);
    } else {
      const newBooking = {
        id,
        lawyerName,
        specialization,
        consultationFee,
        image
      };
      localStorage.setItem('bookings', JSON.stringify([...bookings, newBooking]));
      toast.success(`Appointment booked with ${lawyerName}`);
      
      navigate('/myBookings');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white shadow-lg rounded-xl p-6 md:flex items-center gap-8">
        <div className="flex-shrink-0 text-center">
          <img src={image} alt={lawyerName} className="w-60 h-40 object-cover mx-auto" />
          <p className={`mt-2 text-sm font-medium ${availability === 'Available' ? 'text-green-600' : 'text-red-500'}`}>
            {availability}
          </p>
        </div>

        <div className="mt-6 md:mt-0 md:flex-1">
          <p className="text-sm text-[#176AE5] mb-1">{yearsExperience} Years Experience</p>
          <h2 className="text-3xl font-bold mb-1">{lawyerName}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 text-sm">
            <p className="text-gray-500 text-lg mb-4">{specialization}</p>
            <p className="font-medium text-xl">{lawyerLicense}</p>
            <p className="sm:col-span-2 text-amber-300 text-xl font-medium">{appointmentDay}</p>
            <p className='font-semibold text-xl'>Consultation Fee: ${consultationFee}</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6 items-center space-y-6">
        <button 
          onClick={handleBooking}
          className="mt-6 btn bg-green-500 w-full text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
        >
          Book an Appointment
        </button>

        <div className='flex justify-between'>
          <p className='font-semibold'>Availability</p>
          <p className='text-emerald-300 border rounded-2xl p-1'>Lawyer Available Today</p>
        </div>

        <div className='flex text-amber-200 gap-1'>
          <p><FaClock /></p>
          <p className='text-sm'>
            Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.
          </p>
        </div>

        <button 
          onClick={handleBooking}
          className="mt-6 btn bg-green-500 w-full text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
        >
          Book Appointment Now
        </button>
      </div>
    </div>
  );
};

export default LawyerDetails;


