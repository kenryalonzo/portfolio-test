import Hero from '@/components/hero/Hero';
import Vision from '@/components/vision/Vision';
import SelectedWorks from '@/components/works/SelectedWorks';
import Architecture from '@/components/architecture/Architecture';
import FinalCall from '@/components/contact/FinalCall';
import StratifiedBackground from '@/components/ui/StratifiedBackground';

export default function Home() {
  return (
    <main className="relative bg-[#0A0A0D] min-h-screen">
      <StratifiedBackground />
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
