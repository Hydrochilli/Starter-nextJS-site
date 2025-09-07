import "./globals.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen grid grid-rows-[auto,1fr,auto]">
        {/* Header spans full width */}
        <header className="w-full">
          <Navbar />
        </header>

        {/* Main content area */}
        <main className="grid grid-cols-1 md:grid-cols-3">
          {/* Optional left sidebar or empty spacer */}
          <div className="hidden md:block" />

          {/* Central hero */}
          <div className="col-span-1">
            <Hero />
            {children}
          </div>

          {/* Optional right sidebar or empty spacer */}
          <div className="hidden md:block" />
        </main>

        {/* Footer spans full width */}
        <footer className="w-full">
          <Footer />
        </footer>
      </body>
    </html>
  );
}
