import Hero from '@/components/hero/Hero';
import Vision from '@/components/vision/Vision';
import SelectedWorks from '@/components/works/SelectedWorks';

export default function Home() {
  return (
    <main className="relative bg-[#0B0B0E] min-h-screen">
      <Hero />

      <Vision />

      {/* Act III */}
      <SelectedWorks />

      {/* Short spacer to allow scrolling past Act III for now */}
      <div className="h-[50vh] flex items-center justify-center text-white/20">
        Act IV Coming Soon...
      </div>
    </main>
  );
}
