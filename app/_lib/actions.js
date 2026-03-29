"use server"

import { revalidatePath } from "next/cache"
import { auth, signIn, signOut } from "./auth"
import { createBooking, deleteBooking, getBookings, updateBooking, updateGuest } from "./data-service"
import { redirect } from "next/navigation"

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" })
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" })
}


export async function updateProfileAction(formData) {
  const session = await auth()
  if (!session) {
    throw new Error("User not authenticated")
  }

  const { name, email, nationalID, nationality: formNation } = Object.fromEntries(formData)

  const [nationality, countryFlag] = formNation.split("%")

  if (!/^[a-zA-Z0-9]{6,12}$/.test(nationalID)) {
    throw new Error("National ID must be alphanumeric and between 6 to 12 characters.")
  }

  const updateData = { nationality, countryFlag, nationalID }

  await updateGuest(session.user.id, updateData)

  revalidatePath("/account/profile")
}

export async function deleteReservationAction(bookingId) {
  const session = await auth()
  if (!session) {
    throw new Error("User not authenticated")
  }

  const guestBookings = await getBookings(session.user.id)
  const bookingToDelete = guestBookings.find(booking => booking.id === bookingId)

  if (!bookingToDelete) {
    throw new Error("Booking not found or does not belong to the user.")
  }

  await deleteBooking(bookingId)

  revalidatePath("/account/reservations")
}


export async function updateReservationAction(formData) {
  const session = await auth()
  if (!session) {
    throw new Error("User not authenticated")
  }
  const { bookingId: bId, numGuests, observations } = Object.fromEntries(formData)
  const bookingId = parseInt(bId)

  const guestBookings = await getBookings(session.user.id)
  const bookingToUpdate = guestBookings.find(booking => booking.id == bookingId)

  if (!bookingToUpdate) {
    throw new Error("Booking not found or does not belong to the user.")
  }


  await updateBooking(bookingId, { numGuests, observations })

  revalidatePath("/account/reservations/edit/" + bookingId)
  revalidatePath("/account/reservations")

  redirect("/account/reservations")
}

export async function createReservationAction(bookingData, formData) {
  const session = await auth()
  if (!session) {
    throw new Error("User not authenticated")
  }

  const newBookingData = {
    ...bookingData,
    guestId: session.user.id,
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations").slice(0, 500), // Limit observations to 500 characters
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed"
  }
  // Process formData and create reservation logic here
  // For example, you might extract the necessary fields and call a service function to create the reservation
  await createBooking(newBookingData)

  revalidatePath("/account/reservations")
  revalidatePath(`/cabins/${bookingData.cabinId}`)

  redirect("/cabins/thankyou")

}