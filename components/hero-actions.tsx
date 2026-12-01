"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const ContactDialog = dynamic(() => import("./hero-contact-dialog"));
const ServicesDialog = dynamic(() => import("./hero-services-dialog"));

export function HeroActions() {
  const t = useTranslations("Hero");
  const tServices = useTranslations("ServicesBlock");

  const [contactOpen, setContactOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [contactMounted, setContactMounted] = React.useState(false);
  const [servicesMounted, setServicesMounted] = React.useState(false);
  const [prefilled, setPrefilled] = React.useState("");

  const openContact = (message = "") => {
    setPrefilled(message);
    setContactMounted(true);
    setContactOpen(true);
  };

  const openServices = () => {
    setServicesMounted(true);
    setServicesOpen(true);
  };

  return (
    <>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Button size="lg" onClick={() => openContact()}>
          {t("primaryButton")}
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="bg-background/60 backdrop-blur-sm"
          onClick={openServices}
        >
          {t("secondaryButton")}
        </Button>
      </div>

      {contactMounted && (
        <ContactDialog
          open={contactOpen}
          onOpenChange={setContactOpen}
          prefilledMessage={prefilled}
        />
      )}
      {servicesMounted && (
        <ServicesDialog
          open={servicesOpen}
          onOpenChange={setServicesOpen}
          onSelect={(title) => {
            setServicesOpen(false);
            openContact(`${tServices("prefillPrefix")} ${title}`);
          }}
        />
      )}
    </>
  );
}
