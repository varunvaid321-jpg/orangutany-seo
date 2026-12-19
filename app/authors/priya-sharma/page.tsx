import type { Metadata } from "next";
import { PenNamePage } from "@/components/library/pen-name-page";

export const metadata: Metadata = {
  title: "Priya Sharma, Orangutany",
  description: "Priya Sharma writes for Orangutany about fungal ecology and the seasons.",
  alternates: { canonical: "/authors/priya-sharma" },
};

export default function PriyaSharmaPage() {
  return <PenNamePage slug="priya-sharma" name="Priya Sharma" focus="fungal ecology and the seasons" />;
}
