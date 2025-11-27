import React from "react";

export default function ReservationInfo() {
  const reservationDetails = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 98765 43210",
    date: "2023-10-15",
    time: "19:00",
    guests: 4,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#393E46] to-[#222831] flex justify-center items-center p-6">
      <div className="max-w-md w-full bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-8 shadow-lg text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Reservation Details</h2>
        <div className="mb-4">
          <span className="font-semibold">Name:</span> {reservationDetails.name}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Email:</span> {reservationDetails.email}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Phone:</span> {reservationDetails.phone}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Date:</span> {reservationDetails.date}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Time:</span> {reservationDetails.time}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Guests:</span> {reservationDetails.guests}
        </div>
        <div className="text-center mt-6">
          <button className="bg-[#a9987d] hover:bg-[#927f6a] transition-colors duration-300 font-semibold py-2 px-4 rounded text-white">
            Confirm Reservation
          </button>
        </div>
      </div>
    </div>
  );
}
