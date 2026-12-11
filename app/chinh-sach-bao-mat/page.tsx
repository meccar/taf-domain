import Link from "next/link";
import { ShieldCheck, Lock, UserCog, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { definePage } from "@/lib/define-page";

const NS = "LegalPages.privacyPolicy";

const page = definePage({
  ns: NS,
  path: "/chinh-sach-bao-mat",
  type: "WebPage",
});
export const generateMetadata = page.generateMetadata;

export default async function Page() {
  const t = await getTranslations(NS);
  const sections = t.raw("sections") as Array<{
    title: string;
    body: string;
  }>;

  const sectionIcons = [UserCog, Lock, ShieldCheck, Mail];

  return (
    <>
      <page.PageJsonLd />
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-royal-blue">
            {t("eyebrow")}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mx-auto max-w-3xl text-base text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <div className="space-y-6">
          {sections.map(({ title, body }, index) => {
            const Icon = sectionIcons[index] ?? ShieldCheck;
            return (
              <section
                key={title}
                className="rounded-2xl border bg-card p-6 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <Icon className="h-5 w-5 text-foreground" />
                  </div>
                  <h2 className="text-xl font-semibold">{title}</h2>
                </div>
                <p className="leading-7 text-muted-foreground">{body}</p>
              </section>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border bg-muted/50 p-6">
          <h2 className="mb-3 text-xl font-semibold">{t("rightsTitle")}</h2>
          <p className="leading-7 text-muted-foreground">{t("rightsBody")}</p>
        </div>

        <div className="mt-10 rounded-2xl border bg-card p-6">
          <h2 className="mb-3 text-xl font-semibold">{t("contactTitle")}</h2>
          <p className="leading-7 text-muted-foreground">{t("contactBody")}</p>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            {t("cta")}
          </Link>
        </div>
      </main>
    </>
  );
}
