import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const publicPaths = [
  "/",
  "/about",
  "/services",
  "/services/accounting",
  "/services/advisory",
  "/services/business",
  "/services/household-business",
  "/services/legal",
  "/services/payroll",
  "/services/personal",
  "/services/tax-preparation",
  "/resources",
  "/resources/calculators",
  "/blog",
  "/contact",
  "/chinh-sach-bao-mat",
  "/dieu-khoan-su-dung",
  ...[
    ["business", "accounting"],
    ["business", "corporate-tax-compliance"],
    ["business", "financial-statements"],
    ["business", "payroll"],
    ["business", "accounting-review"],
    ["business", "management-accounting"],
    ["personal", "pit-finalization"],
    ["personal", "multiple-income"],
    ["personal", "tax-refund"],
    ["personal", "tax-registration"],
    ["personal", "freelancer-tax"],
    ["personal", "expat-tax"],
    ["personal", "tax-notice"],
    ["household-business", "household-accounting"],
    ["household-business", "household-tax"],
    ["household-business", "revenue-expense"],
    ["household-business", "einvoice"],
    ["household-business", "marketplace-reconciliation"],
    ["household-business", "multichannel-accounting"],
    ["household-business", "inventory-cost"],
    ["household-business", "household-review"],
  ].map(([category, slug]) => `/services/${category}/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
