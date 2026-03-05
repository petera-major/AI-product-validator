import { Navbar } from "../components/launch-lens/navbar";
import { Hero } from "../components/launch-lens/hero";
import { Pipeline } from "../components/launch-lens/pipeline";
import { Features } from "../components/launch-lens/features";
import { DashboardPreview } from "../components/launch-lens/dashboard-preview";
import { CTA } from "../components/launch-lens/cta";
import { Footer } from "../components/launch-lens/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Pipeline />
      <Features />
      <DashboardPreview />
      <CTA />
      <Footer />
    </main>
  );
}
