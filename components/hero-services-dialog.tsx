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
import { ServicesList } from "./services-list";

export default function HeroServicesDialog({
  open,
  onOpenChange,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (serviceTitle: string) => void;
}) {
  const t = useTranslations("Hero");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay className="bg-black/30 backdrop-blur-sm" />
      <DialogContent className="w-full overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("dialog.servicesTitle")}</DialogTitle>
          <DialogDescription>
            {t("dialog.servicesDescription")}
          </DialogDescription>
        </DialogHeader>
        <ServicesList onSelectService={onSelect} />
      </DialogContent>
    </Dialog>
  );
}
