import type { Metadata } from "next";
import { PenNamePage } from "@/components/library/pen-name-page";

export const metadata: Metadata = {
  title: "Sofia Andersson, Orangutany",
  description: "Sofia Andersson writes for Orangutany about mushroom poisoning cases and public health.",
  alternates: { canonical: "/authors/sofia-andersson" },
};

export default function SofiaAnderssonPage() {
  return <PenNamePage slug="sofia-andersson" name="Sofia Andersson" focus="mushroom poisoning cases and public health" />;
}
