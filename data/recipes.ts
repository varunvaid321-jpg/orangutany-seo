export type RecipePhoto = {
  /** File in public/articles/cooking-wild-mushrooms, always shown whole. */
  file: string;
  width: number;
  height: number;
  alt: string;
  /** Only when the picture needs a word, for example when it shows a close cousin of the dish. */
  caption?: string;
  by: string;
  url: string;
  licence: string;
};

export type RecipeEntry = {
  slug: string;
  speciesSlug: string;
  recipeName: string;
  recipeIntro: string;
  ingredients: string[];
  steps: string[];
  /** A published recipe or method we opened and checked. Leave out when there is none. */
  source?: { label: string; url: string };
  kitchenTip: string;
  /** Rough total, not measured in a kitchen. */
  totalTime: string;
  /** The same total in minutes, waiting included, for search engines. */
  minutes?: number;
  servings: string;
  tasteNote: string;
  photos?: {
    /** The finished plate: top of the page and the recipe card. */
    dish?: RecipePhoto;
    ingredient?: RecipePhoto;
    /** Shown under the step it belongs to (1 = first step). */
    cooking?: RecipePhoto & { step: number };
  };
  /** Set when the recipe is taken down for safety. The page explains why and is left out of lists and the sitemap. */
  hold?: { reasons: { text: string; source?: { label: string; url: string } }[] };
};

export const RECIPES: RecipeEntry[] = [
  {
    slug: "chanterelle-risotto",
    speciesSlug: "cantharellus-cibarius",
    recipeName: "Chanterelle Risotto with Thyme and Parmesan",
    recipeIntro:
      "Chanterelles have a delicate apricot-like aroma that suits a creamy risotto. The key is to cook the chanterelles separately, so they turn golden instead of steaming inside the rice.",
    ingredients: [
      "300g fresh chanterelles, cleaned and torn into pieces",
      "300g arborio rice",
      "1 small onion, finely diced",
      "2 cloves garlic, minced",
      "150ml dry white wine",
      "Pinch of saffron threads (optional, for the golden color in the photo)",
      "1 liter warm chicken or vegetable stock",
      "3 tbsp butter (divided)",
      "60g Parmesan, freshly grated",
      "Fresh thyme leaves",
      "Salt and black pepper",
    ],
    steps: [
      "Melt 1 tbsp butter in a wide pan over medium-high heat. Add the chanterelles in a single layer and season with salt. Let the liquid they release boil off, then cook until the edges turn golden, 6-8 minutes in all. Set aside.",
      "In a heavy-bottomed pot, melt 1 tbsp butter over medium heat. Sauté the onion until translucent (about 4 minutes). Add garlic, cook 30 seconds.",
      "Add rice and stir for 1-2 minutes until the grains are slightly translucent at the edges. Pour in wine and stir until absorbed.",
      "Add the saffron, if using, and the stock, one ladle at a time, stirring frequently. Wait until each addition is mostly absorbed before adding the next. This takes about 18-20 minutes.",
      "When the rice is creamy but still has a slight bite, remove from heat. Stir in remaining butter, Parmesan, and most of the chanterelles. Season to taste.",
      "Serve topped with remaining chanterelles and fresh thyme.",
    ],
    source: {
      label: "Partschins tourist office, South Tyrol",
      url: "https://www.merano-suedtirol.it/en/partschins-rabland-und-toell/food-wine/taste-of-parcines/recipes/dumplings-gnocchi-pasta-risotto-and-more/490-risotto-with-chanterelles.html",
    },
    kitchenTip:
      "Rinse chanterelles quickly, then dry them well on a towel. Wet mushrooms steam instead of browning, so give them space in the pan.",
    totalTime: "45 min",
    servings: "4",
    tasteNote:
      "Chanterelles taste subtly peppery with a faint apricot-like sweetness. The texture is firm and meaty, almost chewy. In risotto, they add a gentle woodsy warmth that lingers. Nothing else tastes quite like them.",
    minutes: 45,
    photos: {
      dish: {
        file: "chanterelle-risotto.jpg",
        width: 1000,
        height: 1333,
        alt: "Golden saffron risotto with fried chanterelles on a white oval plate",
        by: "Nadin Sh",
        url: "https://www.pexels.com/photo/28442559/",
        licence: "Pexels",
      },
      ingredient: {
        file: "chanterelles.jpg",
        width: 1400,
        height: 934,
        alt: "Fresh golden chanterelles with rosemary and thyme on a wooden board",
        by: "Lillian Katrine Kofod",
        url: "https://www.pexels.com/photo/12658690/",
        licence: "Pexels",
      },
      cooking: {
        file: "chanterelles-in-the-pan.jpg",
        width: 1400,
        height: 934,
        alt: "Chanterelles turning golden in a black frying pan",
        step: 1,
        by: "Natalia Sevruk",
        url: "https://www.pexels.com/photo/32810836/",
        licence: "Pexels",
      },
    },
  },
  {
    slug: "porcini-pappardelle",
    speciesSlug: "boletus-edulis",
    recipeName: "Porcini Pappardelle with Brown Butter and Sage",
    recipeIntro:
      "Porcini has a deep, nutty, almost meaty flavor. Wide pasta and brown butter suit it well: the butter brings out the earthiness, and sage keeps the dish from getting too heavy.",
    ingredients: [
      "250g fresh porcini (or 40g dried, soaked in hot water for 30 min)",
      "400g pappardelle pasta",
      "80g unsalted butter",
      "8-10 fresh sage leaves",
      "2 cloves garlic, thinly sliced",
      "60g Pecorino Romano, grated",
      "Squeeze of lemon juice",
      "Salt, black pepper, flaky sea salt for finishing",
    ],
    steps: [
      "If using fresh porcini, scrape off any dirt with a small knife and slice them about 1cm thick. If dried, drain them and keep the soaking liquid for the sauce.",
      "Cook pappardelle in well-salted boiling water until al dente. Reserve 1 cup of pasta water before draining.",
      "While pasta cooks, melt butter in a large skillet over medium heat. Let it foam and start to turn golden brown (about 3-4 minutes). The moment it smells nutty, add sage leaves. They'll crackle and crisp in about 30 seconds.",
      "Add garlic slices and porcini to the brown butter. Sauté for 5-6 minutes until the mushrooms are golden at the edges and tender all the way through.",
      "Add drained pasta to the skillet with a splash of pasta water. Toss everything together, adding more pasta water as needed until you have a silky, glossy sauce.",
      "Finish with lemon juice, Pecorino, and flaky salt. Serve immediately.",
    ],
    source: {
      label: "GialloZafferano",
      url: "https://www.giallozafferano.com/social-bites/Homemade-Pappardelle-with-Porcini-Mushrooms",
    },
    kitchenTip:
      "Dried porcini work well here too. Strain the soaking liquid through a paper filter to catch the grit, then use some of it in place of the pasta water.",
    totalTime: "30 min (plus 30 min soaking if dried)",
    servings: "4",
    tasteNote:
      "Porcini has the deepest, most intensely nutty flavor of any mushroom. Think roasted hazelnuts meets beef broth. The brown butter and sage amplify this into something almost overwhelmingly savory. The texture is dense and satisfying, like a well-cooked potato.",
    minutes: 30,
    photos: {
      dish: {
        file: "porcini-pappardelle.jpg",
        width: 1400,
        height: 1021,
        alt: "Pappardelle with mushrooms and a pile of grated cheese in a white bowl",
        by: "Sylwester Ficek",
        url: "https://www.pexels.com/photo/11041859/",
        licence: "Pexels",
      },
      ingredient: {
        file: "porcini.jpg",
        width: 1000,
        height: 1333,
        alt: "A pile of fresh porcini with brown caps and thick pale stems",
        by: "Nadin Sh",
        url: "https://www.pexels.com/photo/18363394/",
        licence: "Pexels",
      },
      cooking: {
        file: "cleaning-porcini.jpg",
        width: 1200,
        height: 1200,
        alt: "A cook in an apron cleaning large porcini with a small knife",
        step: 1,
        by: "Boryslav Shoot",
        url: "https://www.pexels.com/photo/14164518/",
        licence: "Pexels",
      },
    },
  },
  {
    slug: "morels-cream-toast",
    speciesSlug: "morchella-esculenta",
    recipeName: "Morels in Cream Sauce on Toast",
    recipeIntro: "",
    ingredients: [],
    steps: [],
    kitchenTip: "",
    totalTime: "",
    servings: "",
    tasteNote: "",
    hold: {
      reasons: [
        {
          text: "In 2023, 51 people reported stomach illness after eating at one Montana restaurant, and two of them died. The outbreak was linked to morels.",
          source: { label: "CDC report", url: "https://www.cdc.gov/mmwr/volumes/73/wr/mm7310a1.htm" },
        },
        {
          text: "The toxins in morels are not fully understood. Cooking them properly can lower the risk, but it does not guarantee they are safe.",
          source: { label: "FDA", url: "https://www.fda.gov/food/outbreaks-foodborne-illness/investigation-illnesses-morel-mushrooms-may-2023" },
        },
        {
          text: "Poisonous mushrooms can look very much like morels. Cooking does not destroy the toxins of most poisonous mushrooms.",
          source: { label: "Ontario Poison Centre", url: "https://www.ontariopoisoncentre.ca/Newsandevents/News/true-morel-mushrooms/" },
        },
      ],
    },
  },
  {
    slug: "lions-mane-crab-cakes",
    speciesSlug: "hericium-erinaceus",
    recipeName: "Lion's Mane 'Crab Cake' Sandwich",
    recipeIntro:
      "Shred lion's mane and sauté it, and the fibers pull apart much like crabmeat. Here they become crisp golden cakes, stacked in toasted bread with tomato, arugula and tartar sauce.",
    ingredients: [
      "350g lion's mane mushroom, shredded into thin strands by hand",
      "1 egg, beaten",
      "3 tbsp mayonnaise",
      "1 tsp Dijon mustard",
      "1 tsp Old Bay seasoning",
      "1 tbsp fresh lemon juice",
      "2 green onions, thinly sliced",
      "50g panko breadcrumbs (plus more for coating)",
      "2 tbsp butter or oil for frying",
      "8 slices of seeded bread, toasted",
      "1 large tomato, sliced",
      "A handful of arugula",
      "Tartar sauce and lemon wedges",
    ],
    steps: [
      "Shred the lion's mane by pulling it apart with your hands into thin, crab-like strands. Sauté in a dry pan over medium-high heat for 5-6 minutes until moisture evaporates and edges turn golden. Let cool.",
      "In a bowl, combine the cooled lion's mane with egg, mayonnaise, mustard, Old Bay, lemon juice, green onions, and panko. Mix gently (don't compress it; you want a loose texture like crab cakes).",
      "Form into 6-8 patties, about 2cm thick. If the mixture is too wet, add more panko. Lightly coat the outside in additional panko.",
      "Heat butter in a skillet over medium heat. Cook the patties for 3-4 minutes per side until golden brown and 74°C (165°F) in the center.",
      "Spread the toast with tartar sauce and stack it with a hot cake or two, tomato and arugula. Serve with lemon wedges. The cakes are just as good without the bread.",
    ],
    source: {
      label: "Mushroom Council",
      url: "https://www.mushroomcouncil.com/recipes/lions-mane-mushroom-crab-cakes/",
    },
    kitchenTip:
      "Choose lion's mane that is white and firm. Squeeze out the liquid after the first cooking, or the cakes may fall apart.",
    totalTime: "35 min",
    servings: "3-4",
    tasteNote:
      "Lion's mane tastes like lobster or crab, with a mild sweetness and a clean ocean-like undertone. Seriously. The shredded texture reinforces the illusion. When pan-fried with butter, the edges get crispy and the center stays tender.",
    minutes: 35,
    photos: {
      dish: {
        file: "lions-mane-sandwich.jpg",
        width: 683,
        height: 1024,
        alt: "Golden fried lion's mane with tomato and arugula between two slices of toasted seeded bread",
        caption: "Fried lion's mane with tomato and arugula in toasted bread.",
        by: "Diana Klimovich, Kurman Communications",
        url: "https://www.flickr.com/photos/kurmanphotos/52800477448/",
        licence: "CC BY 2.0",
      },
      ingredient: {
        file: "fresh-lions-mane.jpg",
        width: 1024,
        height: 683,
        alt: "Three fresh lion's mane mushrooms with long white spines on a wooden table by a window",
        by: "Jon Roberts",
        url: "https://www.flickr.com/photos/jon_roberts/7525148042/",
        licence: "CC BY-SA 2.0",
      },
      cooking: {
        file: "lions-mane-in-the-pan.jpg",
        width: 1024,
        height: 683,
        alt: "Pieces of lion's mane fried golden brown in a pan",
        caption: "This is the golden brown to look for.",
        step: 1,
        by: "Maximilian Paradiz",
        url: "https://www.flickr.com/photos/maxorz/51533265169/",
        licence: "CC BY 2.0",
      },
    },
  },
  {
    slug: "maitake-miso-roasted",
    speciesSlug: "grifola-frondosa",
    recipeName: "Roasted Hen of the Woods with Miso Glaze",
    recipeIntro:
      "Maitake, also called hen of the woods, roasts well in big pieces: the thin edges crisp up while the center stays tender. The miso glaze makes it more savory still.",
    ingredients: [
      "400g hen of the woods, torn into large pieces along natural fracture lines",
      "2 tbsp white miso paste",
      "1 tbsp rice vinegar",
      "1 tbsp maple syrup",
      "1 tbsp toasted sesame oil",
      "1 tbsp neutral oil (grapeseed or vegetable)",
      "1 tsp grated fresh ginger",
      "Sesame seeds and sliced green onion for garnish",
    ],
    steps: [
      "Preheat oven to 220°C (425°F). Tear the hen of the woods into large, steak-like pieces by following the natural layers. You want pieces roughly the size of your palm.",
      "Whisk together miso, rice vinegar, maple syrup, sesame oil, neutral oil, and ginger.",
      "Arrange mushroom pieces on a parchment-lined baking sheet in a single layer, frilly side up. Brush generously with the miso glaze.",
      "Roast for 20-25 minutes until the edges are deeply browned and crispy. The thin, frilly parts will get chip-like while the thick base stays juicy.",
      "Garnish with sesame seeds and green onion. Serve as a main course with rice, or as a side.",
    ],
    source: {
      label: "Mushroom Council",
      url: "https://www.mushroomcouncil.com/articles/mouthwatering-methods-for-cooking-every-mushroom-variety/",
    },
    kitchenTip:
      "Tear the mushroom instead of cutting it. Ragged edges hold more glaze and turn crisper.",
    totalTime: "35 min",
    servings: "4",
    tasteNote:
      "Maitake has a deep, earthy flavor with a slight nuttiness. The roasted edges become intensely savory, almost like crispy bacon. The miso glaze adds sweetness and umami. The texture varies from crispy-thin at the edges to tender and succulent at the thick base.",
    minutes: 35,
    photos: {
      dish: {
        file: "roasted-hen-of-the-woods.jpg",
        width: 1024,
        height: 768,
        alt: "A roasted hen of the woods, dark and crisp at the edges, in red sauce on a white plate",
        caption: "Roasted until dark and crisp at the edges, here in a red sauce.",
        by: "T.Tseng",
        url: "https://www.flickr.com/photos/68147320@N02/45840849251/",
        licence: "CC BY 2.0",
      },
      ingredient: {
        file: "fresh-maitake.jpg",
        width: 1024,
        height: 576,
        alt: "Close view of a fresh maitake with many small overlapping caps",
        by: "USDA",
        url: "https://www.flickr.com/photos/41284017@N08/30749388521",
        licence: "public domain",
      },
      cooking: {
        file: "maitake-on-the-grill.jpg",
        width: 1024,
        height: 683,
        alt: "Clusters of maitake browning on a grill over glowing charcoal",
        caption: "A hot charcoal grill works too. Brush the glaze on near the end so it does not burn.",
        step: 4,
        by: "eugevon",
        url: "https://www.flickr.com/photos/eugevon/26968534586/",
        licence: "CC BY-SA 2.0",
      },
    },
  },
  {
    slug: "black-trumpet-butter-steak",
    speciesSlug: "craterellus-cornucopioides",
    recipeName: "Black Trumpet Mushroom Butter on Steak",
    recipeIntro:
      "Black trumpets are thin, dark, horn-shaped mushrooms with a rich, almost smoky flavor. Chopped and mixed into butter, they make a simple topping that melts over a hot steak.",
    ingredients: [
      "100g fresh black trumpets (or 20g dried, rehydrated)",
      "115g unsalted butter, at room temperature",
      "1 small clove garlic, finely grated",
      "1 tsp fresh thyme, minced",
      "1/2 tsp flaky sea salt",
      "4 steaks of your choice (ribeye, strip, or filet)",
      "Freshly ground black pepper",
    ],
    steps: [
      "Clean the black trumpets by slicing lengthwise and rinsing quickly (they tend to harbor grit inside the trumpet). Pat dry thoroughly, then chop finely.",
      "Sauté the chopped trumpets in a dry pan over medium heat until all moisture evaporates and they smell intensely earthy (about 5 minutes). Let cool completely.",
      "Mix the cooled mushrooms into softened butter along with garlic, thyme, and salt. Roll into a log using plastic wrap and refrigerate for at least 1 hour.",
      "Season the steaks with salt and pepper. Sear in a very hot cast iron pan, turning a few times, until a thermometer in the thickest part reads 63°C (145°F) for medium-rare or 71°C (160°F) for medium.",
      "Rest steaks for 5 minutes. Slice a thick round of the black trumpet butter and place on top of each steak. Let it melt.",
    ],
    kitchenTip:
      "Make a double batch of the butter. It is just as good on toast, eggs or pasta.",
    totalTime: "20 min (plus 1 hr chill)",
    servings: "4",
    tasteNote:
      "Black trumpets taste smoky, rich and a little like truffle. Mixed into butter, that depth melts into the steak juices.",
    minutes: 80,
    photos: {
      dish: {
        file: "steak-with-herb-butter.jpg",
        width: 1400,
        height: 1050,
        alt: "A seared steak with a slice of herb butter melting on top",
        caption: "This is herb butter. Black trumpet butter melts the same way, with dark flecks instead of green.",
        by: "Mi Butter SA",
        url: "https://www.pexels.com/photo/6875724/",
        licence: "Pexels",
      },
      ingredient: {
        file: "black-trumpets.jpg",
        width: 1400,
        height: 934,
        alt: "Black trumpet mushrooms among orange autumn leaves",
        by: "Vladimir Srajber",
        url: "https://www.pexels.com/photo/29240483/",
        licence: "Pexels",
      },
      cooking: {
        file: "steaks-in-the-pan.jpg",
        width: 1000,
        height: 1333,
        alt: "Ribeye steaks searing in a pan with foaming butter and herbs",
        step: 4,
        by: "Samira Abdullaeva",
        url: "https://www.pexels.com/photo/40366703/",
        licence: "Pexels",
      },
    },
  },
  {
    slug: "chicken-of-the-woods-tacos",
    speciesSlug: "laetiporus-sulphureus",
    recipeName: "Chicken of the Woods Tacos with Lime Crema",
    recipeIntro: "",
    ingredients: [],
    steps: [],
    kitchenTip: "",
    totalTime: "",
    servings: "",
    tasteNote: "",
    hold: {
      reasons: [
        {
          text: "Doctors in Vancouver reported a child who had visual hallucinations and lost coordination after eating chicken of the woods.",
          source: { label: "Canadian Medical Association Journal, 1988", url: "https://pubmed.ncbi.nlm.nih.gov/3383041/" },
        },
        {
          text: "The earlier page said to pick it from hardwood trees and to try a small amount first. Neither one shows that a mushroom is safe.",
        },
      ],
    },
  },
  {
    slug: "oyster-mushroom-katsu",
    speciesSlug: "pleurotus-ostreatus",
    recipeName: "Oyster Mushroom Katsu",
    recipeIntro:
      "Japanese katsu, traditionally made with pork or chicken, works surprisingly well with large oyster mushroom caps. The mushroom holds together through the breading and frying, and you end up with something that has a crispy outside and a soft, savory inside. With tonkatsu sauce, shredded cabbage, and rice, this is proper comfort food.",
    ingredients: [
      "4-6 large oyster mushroom caps (the biggest you can find)",
      "60g all-purpose flour",
      "2 eggs, beaten",
      "120g panko breadcrumbs",
      "Neutral oil for frying (about 3cm deep)",
      "Tonkatsu sauce (or mix: 2 tbsp ketchup + 2 tbsp Worcestershire + 1 tsp soy sauce + 1 tsp sugar)",
      "Shredded cabbage, steamed rice, lemon wedges",
    ],
    steps: [
      "Pull the oyster mushrooms apart and pick the largest caps. Press them gently flat between your palms, which helps them hold the breading.",
      "Set up a breading station: flour in one dish, beaten eggs in another, panko in a third. Season the flour with salt and pepper.",
      "Dredge each mushroom cap in flour (shake off excess), dip in egg, then press firmly into panko on both sides.",
      "Heat oil to 170°C (340°F) in a deep pan. Fry the katsu pieces for 2-3 minutes per side until deep golden brown and hot all the way through. Drain on a wire rack.",
      "Slice into strips, arrange over shredded cabbage with rice. Drizzle with tonkatsu sauce and serve with lemon wedges.",
    ],
    kitchenTip:
      "Fry in small batches so the oil stays hot, and rest the pieces on a rack so the crust stays crisp.",
    totalTime: "25 min",
    servings: "2-3",
    tasteNote:
      "Oyster mushrooms have a mild, slightly anise-like flavor. The taste is gentle, almost delicate, which makes them a perfect blank canvas for bold seasonings. In katsu form, the crispy panko contrasts with the silky mushroom inside. Think of a chicken nugget, but softer and more interesting.",
    minutes: 25,
    photos: {
      dish: {
        file: "crispy-oyster-mushrooms.jpg",
        width: 1400,
        height: 934,
        alt: "Crispy fried mushrooms in a white dish with a dark dipping sauce",
        caption: "Crispy fried mushrooms with a dark dipping sauce. Panko makes the crust even crunchier.",
        by: "Marvin Sacdalan",
        url: "https://www.pexels.com/photo/13065199/",
        licence: "Pexels",
      },
      ingredient: {
        file: "oyster-mushrooms.jpg",
        width: 1000,
        height: 1498,
        alt: "Clusters of fresh oyster mushrooms with cherry tomatoes, garlic and chilies on dark wood",
        by: "Polina",
        url: "https://www.pexels.com/photo/5644975/",
        licence: "Pexels",
      },
      cooking: {
        file: "tearing-oyster-mushrooms.jpg",
        width: 1000,
        height: 1500,
        alt: "Hands pulling a cluster of oyster mushrooms apart over a wooden board",
        step: 1,
        by: "cottonbro studio",
        url: "https://www.pexels.com/photo/6822590/",
        licence: "Pexels",
      },
    },
  },
];

/** Recipes shown in lists, search and the sitemap. */
export const ACTIVE_RECIPES = RECIPES.filter((r) => !r.hold);

export function getRecipeBySlug(slug: string): RecipeEntry | undefined {
  return RECIPES.find((r) => r.slug === slug);
}
