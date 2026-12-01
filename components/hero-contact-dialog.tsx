"use client";

import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogOverlay,
} from "@/components/ui/dialog";
import { ContactForm } from "./contact-form";
import { sendContactEmail } from "@/app/contact/actions";

export default function HeroContactDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prefilledMessage?: string;
}) {
  const t = useTranslations("Hero");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay className="bg-black/30 backdrop-blur-sm" />
      <DialogContent className="w-full overflow-y-auto sm:max-w-lg">
        <DialogHeader className="mb-5">
          <DialogTitle>{t("dialog.contactTitle")}</DialogTitle>
          <DialogDescription>
            {t("dialog.contactDescription")}
          </DialogDescription>
        </DialogHeader>
        <ContactForm
          variant="card"
          compact
          title={t("contactForm.title")}
          description={t("contactForm.description")}
          submitLabel={t("contactForm.submitLabel")}
          source="home-cta"
          onSubmitAction={sendContactEmail}
        />
      </DialogContent>
    </Dialog>
  );
}
