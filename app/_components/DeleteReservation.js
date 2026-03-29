"use client";

import { useTransition } from "react";
import { deleteReservationAction } from "../_lib/actions";
import { TrashIcon } from '@heroicons/react/24/solid';
import Spinner from "./Spinner";

function DeleteReservation({ bookingId }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this reservation?')) {
      startTransition(() => {
        deleteReservationAction(bookingId);
      });
    }

  }
  return (
    <button onClick={handleDelete} className='group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 flex-grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900'>
      {
        !isPending ?
          <>
            <TrashIcon className='h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors' />
            <span className='mt-1'>Delete</span>
          </>
          : (<span className='text-sm text-primary-400'><Spinner /></span>)}
    </button>
  );
}

export default DeleteReservation;
