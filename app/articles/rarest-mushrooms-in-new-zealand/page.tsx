import { RareCountryPage, rareCountryMetadata } from "@/components/articles/rare-country-page";

const SLUG = "rarest-mushrooms-in-new-zealand";

export const metadata = rareCountryMetadata(SLUG);

export default function Page() {
  return <RareCountryPage slug={SLUG} />;
}
