import Logo from "./_components/Logo"
import Navigation from "./_components/Navigation"

import { Josefin_Sans } from "next/font/google"

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-josefin-sans",
  weight: ["400", "500", "600", "700"],
})

import "./_styles/globals.css"
import Header from "./_components/Header"
import { ReservationProvider } from "./_components/ReservationContext"

export const metadata = {
  title: {
    template: "%s | The Wild Oasis",
    default: "The Wild Oasis"
  },
  description: " Luxury cabin rental located in the heart of nature. Experience tranquility and adventure in our cozy cabins surrounded by breathtaking landscapes. Book your stay today and escape to the wild oasis!",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${josefinSans.className} antialiased relative bg-primary-950 text-gray-50 min-h-screen flex flex-col`}>
        <Header />
        <div className="flex-1 grid px-8 py-12">

          <main className="max-w-7xl mx-auto w-full">
            <ReservationProvider>
              {children}
            </ReservationProvider>
          </main>
        </div>
      </body>
    </html>
  )
}
