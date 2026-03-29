"use server"

import { revalidatePath } from "next/cache"
import { auth, signIn, signOut } from "./auth"
import { deleteBooking, getBookings, updateGuest } from "./data-service"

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