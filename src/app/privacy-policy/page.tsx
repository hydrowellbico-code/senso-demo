import type { Metadata } from "next";
import ContentLegalPage from "@/components/ContentLegalPage";
import { privacyPolicy } from "@/data/pages/legal";

export const metadata: Metadata = { title: { absolute: "Privacy Policy" } };

export default function PrivacyPolicyPage() {
  return <ContentLegalPage page={privacyPolicy} />;
}
