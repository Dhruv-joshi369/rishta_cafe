import type { ReactNode } from "react";
import { SiteEffects } from "@/components/animations/site-effects";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteEffects />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
