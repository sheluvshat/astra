import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";
import { Process } from "@/components/sections/process";
import { Why } from "@/components/sections/why";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-ink-0"
      >
        Перейти к содержимому
      </a>
      <Nav />
      <main>
        <Hero />
        <Trust />
        <About />
        <Services />
        <Work />
        <Process />
        <Why />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
