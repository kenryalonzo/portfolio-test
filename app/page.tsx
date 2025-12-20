import Hero from '@/components/hero/Hero';
import Vision from '@/components/vision/Vision';
import SelectedWorks from '@/components/works/SelectedWorks';
import Architecture from '@/components/architecture/Architecture';

export default function Home() {
  return (
    <main className="relative bg-[#0B0B0E] min-h-screen">
      <Hero />

      <Vision />

      {/* Act III */}
      <SelectedWorks />

      {/* Act IV */}
      <Architecture />

      {/* Final Act Spacer */}
      <div className="h-[50vh] flex items-center justify-center text-white/20">
        Final Call Coming Soon...
      </div>
    </main>
  );
}
