import type { Metadata } from "next";
import { PenNamePage } from "@/components/library/pen-name-page";

export const metadata: Metadata = {
  title: "Mei Lin Chen, Orangutany",
  description: "Mei Lin Chen writes for Orangutany about mushroom science, medicine and technology.",
  alternates: { canonical: "/authors/mei-lin-chen" },
};

export default function MeiLinChenPage() {
  return <PenNamePage slug="mei-lin-chen" name="Mei Lin Chen" focus="mushroom science, medicine and technology" />;
}
