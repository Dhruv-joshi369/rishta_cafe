import { PageTransition } from "@/components/animations/page-transition";
import { HomeSections } from "@/components/sections/home-sections";

export default function Home() {
  return (
    <PageTransition>
      <HomeSections />
    </PageTransition>
  );
}
