// src/components/Footer.tsx
'use client';

export default function Footer() {
  return (
    <footer className="bg-brand-700 text-white py-6 mt-12">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="mb-2">&copy; {new Date().getFullYear()} Outdoor Education. All rights reserved.</p>
        <p className="text-sm">
          Designed with care to help you grow closer to nature.
        </p>
      </div>
    </footer>
  );
}
