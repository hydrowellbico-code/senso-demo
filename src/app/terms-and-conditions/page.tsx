import type { Metadata } from "next";
import ContentLegalPage from "@/components/ContentLegalPage";
import { termsAndConditions } from "@/data/pages/legal";

export const metadata: Metadata = { title: { absolute: "Terms and Conditions" } };

export default function TermsAndConditionsPage() {
  return <ContentLegalPage page={termsAndConditions} />;
}
