// A species we have no record of must stop the build, never show a photo without its label by accident.
import { NewsSpeciesPhoto } from "@/components/news/news-species-photo";

export default function Page() {
  return <NewsSpeciesPhoto src="/compare/undersides/galerina-marginata-ring.jpg" alt="" species="no-such-mushroom">Photo: none</NewsSpeciesPhoto>;
}
