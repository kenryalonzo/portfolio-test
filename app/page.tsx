import Hero from '@/components/hero/Hero';
import Vision from '@/components/vision/Vision';
import SelectedWorks from '@/components/works/SelectedWorks';
import Architecture from '@/components/architecture/Architecture';
import FinalCall from '@/components/contact/FinalCall';

export default function Home() {
  return (
    <main className="relative bg-[#0B0B0E] min-h-screen">
      <Hero />

      <Vision />

      {/* Act III */}
      <SelectedWorks />

      {/* Act IV */}
      <Architecture />

      {/* Act V */}
      <FinalCall />
    </main>
  );
}
