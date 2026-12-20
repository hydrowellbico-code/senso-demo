import type { Metadata } from "next";
import ContentLegalPage from "@/components/ContentLegalPage";
import { policies } from "@/data/pages/legal";

export const metadata: Metadata = { title: { absolute: "Policies - Senso" } };

export default function PoliciesPage() {
  return <ContentLegalPage page={policies} />;
}
