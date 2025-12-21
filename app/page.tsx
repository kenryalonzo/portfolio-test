import Hero from '@/components/hero/Hero';
import Vision from '@/components/vision/Vision';
import SelectedWorks from '@/components/works/SelectedWorks';
import Architecture from '@/components/architecture/Architecture';
import FinalCall from '@/components/contact/FinalCall';
import StratifiedBackground from '@/components/ui/StratifiedBackground';
import ActTransition from '@/components/ui/ActTransition';
import ScrollIndicator from '@/components/ui/ScrollIndicator';
import FadeToBlack from '@/components/ui/FadeToBlack';

export default function Home() {
  return (
    <main className="relative bg-[#0A0A0D] min-h-screen">
      <StratifiedBackground />
      <div className="relative">
        <Hero />
        <ScrollIndicator />
      </div>

      <ActTransition />
      <Vision />

      <ActTransition />
      <SelectedWorks />

      <ActTransition />
      <Architecture />

      <ActTransition />
      <FinalCall />

      <FadeToBlack />
    </main>
  );
}
