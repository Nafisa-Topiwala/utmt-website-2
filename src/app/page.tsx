import { Approach } from "@/components/sections/Approach";
import { DonorMarquee } from "@/components/sections/DonorMarquee";
import { Hero } from "@/components/sections/Hero";
import { Purpose } from "@/components/sections/Purpose";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Purpose />
      <Approach />
      <DonorMarquee />
    </main>
  );
}
