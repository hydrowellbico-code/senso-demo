import type { Metadata } from "next";
import ContentLegalPage from "@/components/ContentLegalPage";
import { shippingAndReturns } from "@/data/pages/legal";

export const metadata: Metadata = { title: { absolute: "Shipping & Returns" } };

export default function ShippingAndReturnsPage() {
  return <ContentLegalPage page={shippingAndReturns} />;
}
