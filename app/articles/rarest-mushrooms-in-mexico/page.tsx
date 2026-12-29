import { RareCountryPage, rareCountryMetadata } from "@/components/articles/rare-country-page";

const SLUG = "rarest-mushrooms-in-mexico";

export const metadata = rareCountryMetadata(SLUG);

export default function Page() {
  return <RareCountryPage slug={SLUG} />;
}
