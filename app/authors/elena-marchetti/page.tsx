import type { Metadata } from "next";
import { PenNamePage } from "@/components/library/pen-name-page";

export const metadata: Metadata = {
  title: "Elena Marchetti, Orangutany",
  description: "Elena Marchetti writes for Orangutany about dangerous and rare mushrooms.",
  alternates: { canonical: "/authors/elena-marchetti" },
};

export default function ElenaMarchettiPage() {
  return <PenNamePage slug="elena-marchetti" name="Elena Marchetti" focus="dangerous and rare mushrooms" />;
}
