import { LandingPage } from "@/components/landing/LandingPage";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <LandingPage />
      </main>
      <SiteFooter />
    </>
  );
}
