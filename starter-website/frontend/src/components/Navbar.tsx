// src/components/Navbar.tsx
'use client';
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-brand-700 text-white">
      <div className="mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Tzemach Outdoor Ed
        </Link>
        <div className="space-x-6 hidden md:flex">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
        </div>
        {/* Mobile Menu Toggle (optional) */}
        <div className="md:hidden">
          <button aria-label="Toggle menu">
            <span className="block w-6 h-0.5 bg-white mb-1"></span>
            <span className="block w-6 h-0.5 bg-white mb-1"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
