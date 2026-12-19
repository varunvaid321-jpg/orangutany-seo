import type { Metadata } from "next";
import { PenNamePage } from "@/components/library/pen-name-page";

export const metadata: Metadata = {
  title: "James Whitfield, Orangutany",
  description: "James Whitfield writes for Orangutany about beginner foraging.",
  alternates: { canonical: "/authors/james-whitfield" },
};

export default function JamesWhitfieldPage() {
  return <PenNamePage slug="james-whitfield" name="James Whitfield" focus="beginner foraging" />;
}
