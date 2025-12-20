import Hero from '@/components/hero/Hero';
import Vision from '@/components/vision/Vision';

export default function Home() {
  return (
    <main className="relative bg-[#0B0B0E] min-h-screen">
      <Hero />

      <Vision />

      {/* Short spacer to allow scroll testing beyond Act II */}
      <div className="h-[50vh] flex items-center justify-center text-white/20">
        Act III Coming Soon...
      </div>
    </main>
  );
}
