import Logo from "./_components/Logo"
import Navigation from "./_components/Navigation"

import "./_styles/globals.css"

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
      <body className="bg-blue-800 text-gray-50 min-h-screen">
        <header>
          <Logo />
          <Navigation />
        </header>
        <main>

          {children}
        </main>
        <footer>
          We're here
        </footer>
      </body>
    </html>
  )
}
