import PublicNavbar from "../components/layout/PublicNavbar";
import Footer from "../components/layout/Footer";

import HeroSection from "../components/home/HeroSection";
import TrustedBy from "../components/home/TrustedBy";
import ProcessSection from "../components/home/ProcessSection";
import AudienceSection from "../components/home/AudienceSection";

export default function Home() {
  return (
    <>
      <PublicNavbar />
      <HeroSection />
      <TrustedBy />
      <ProcessSection />
      <AudienceSection />
      <Footer />
    </>
  );
}
