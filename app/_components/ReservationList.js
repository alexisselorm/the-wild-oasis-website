"use client";

import { useOptimistic } from "react";
import ReservationCard from "./ReservationCard";
import { deleteReservationAction } from "../_lib/actions";

const ReservationList = ({ bookings }) => {

  const [optimisticBookings, setOptimisticBookings] = useOptimistic(bookings, (currentBookings, bookingId) => {
    return currentBookings.filter(booking => booking.id !== bookingId)
  });

  async function handleDelete(bookingId) {
    setOptimisticBookings(bookingId)
    await deleteReservationAction(bookingId);
  }

  return (
    <ul className="space-y-6">
      {optimisticBookings.map((booking) => (
        <ReservationCard onDelete={handleDelete} booking={booking} key={booking.id} />
      ))}
    </ul>
  );
};

export default ReservationList;