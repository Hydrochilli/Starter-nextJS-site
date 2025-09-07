// src/components/Hero.tsx
'use client';

export default function Hero() {
  return (
    <section className="bg-brand-50 text-brand-700 py-20">
      <div className="mx-auto max-w-3xl text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Connect with Nature, Grow with Us
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Outdoor education in horticulture, forest-school, survival & adventure.
        </p>
        <a
          href="/contact"
          className="inline-block bg-brand-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-600 transition"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
