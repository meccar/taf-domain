// app/page.tsx (server component, no "use client")
import { Hero } from "@/components/hero";
import { ServicesBlock } from "@/components/services-block";
import { WhyUsBlock } from "@/components/why-us-block";
import { CtaBlock } from "@/components/cta-block";
import { ExecutiveKPI } from "@/components/executive-kpi";
import { definePage } from "@/lib/define-page";

const page = definePage({
  ns: "Metadata",
  path: "/",
  type: "WebPage",
  absoluteTitle: true,
});
export const generateMetadata = page.generateMetadata;

export default function Home() {
  return (
    <>
      <page.PageJsonLd />
      <main className="flex-1">
        <Hero />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 pb-20 pt-20 sm:px-8 lg:gap-12 lg:px-12 lg:pb-24">
          <ServicesBlock />
          <WhyUsBlock />
          <CtaBlock />
          <ExecutiveKPI />
        </div>
      </main>
    </>
  );
}
