import Image from "next/image";
import { getTranslations } from "next-intl/server";
import heroImg from "@/public/hero.webp";
import { HeroActions } from "./hero-actions";
import { ShieldCheck } from "lucide-react";

export async function Hero() {
  const t = await getTranslations("Hero");

  return (
    <section className="relative isolate flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-hidden">
      <Image
        src={heroImg}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={55}
        placeholder="blur"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/80 to-background/95" />
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-accent" />
            <span>{t("badge")}</span>
          </div>

          <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-foreground [text-wrap:balance]">
            {t("titleLineOne")}
            <br />
            {t("titleLineTwo")}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-[1.7] text-muted-foreground">
            {t("description")}
          </p>

          <HeroActions />
        </div>
      </div>
    </section>
  );
}
