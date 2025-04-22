const getBookings = () => {
    const stored = localStorage.getItem('bookings');
    return stored ? JSON.parse(stored) : [];
  };
  
  const saveBooking = (newBooking) => {
    const current = getBookings();
    localStorage.setItem('bookings', JSON.stringify([...current, newBooking]));
  };