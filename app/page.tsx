import Hero from '@/components/hero/Hero';

export default function Home() {
  return (
    <main className="relative bg-[#0B0B0E] min-h-screen">
      <Hero />

      {/* Short spacer to allow scroll testing beyond Hero for now */}
      <div className="h-screen flex items-center justify-center text-white/20">
        Act II Coming Soon...
      </div>
    </main>
  );
}
