export type RecipeEntry = {
  slug: string;
  speciesSlug: string;
  recipeName: string;
  recipeIntro: string;
  ingredients: string[];
  steps: string[];
  /** A published recipe or method we opened and checked. Leave out when there is none. */
  source?: { label: string; url: string };
  allergens: string;
  kitchenTip: string;
  /** Rough total, not measured in a kitchen. */
  totalTime: string;
  servings: string;
  tasteNote: string;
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
      "1 liter warm chicken or vegetable stock",
      "3 tbsp butter (divided)",
      "60g Parmesan, freshly grated",
      "Fresh thyme leaves",
      "Salt and black pepper",
    ],
    steps: [
      "Melt 1 tbsp butter in a wide pan over medium-high heat. Add chanterelles in a single layer, season with salt, and cook without stirring for 2-3 minutes until golden. Stir once, cook another minute. Set aside.",
      "In a heavy-bottomed pot, melt 1 tbsp butter over medium heat. Saute onion until translucent (about 4 minutes). Add garlic, cook 30 seconds.",
      "Add rice and stir for 1-2 minutes until the grains are slightly translucent at the edges. Pour in wine and stir until absorbed.",
      "Add stock one ladle at a time, stirring frequently. Wait until each addition is mostly absorbed before adding the next. This takes about 18-20 minutes.",
      "When the rice is creamy but still has a slight bite, remove from heat. Stir in remaining butter, Parmesan, and most of the chanterelles. Season to taste.",
      "Serve topped with remaining chanterelles and fresh thyme.",
    ],
    source: {
      label: "Partschins tourist office, South Tyrol",
      url: "https://www.merano-suedtirol.it/en/partschins-rabland-und-toell/food-wine/taste-of-parcines/recipes/dumplings-gnocchi-pasta-risotto-and-more/490-risotto-with-chanterelles.html",
    },
    allergens: "Milk (butter, Parmesan) and sulphites (wine). Check the stock label.",
    kitchenTip:
      "Rinse chanterelles quickly, then dry them well on a towel. Wet mushrooms steam instead of browning, so give them space in the pan.",
    totalTime: "45 min",
    servings: "4",
    tasteNote:
      "Chanterelles taste subtly peppery with a faint apricot-like sweetness. The texture is firm and meaty, almost chewy. In risotto, they add a gentle woodsy warmth that lingers. Nothing else tastes quite like them.",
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
      "If using fresh porcini, slice them about 1cm thick. If dried, drain and reserve the soaking liquid (gold for sauces).",
      "Cook pappardelle in well-salted boiling water until al dente. Reserve 1 cup of pasta water before draining.",
      "While pasta cooks, melt butter in a large skillet over medium heat. Let it foam and start to turn golden brown (about 3-4 minutes). The moment it smells nutty, add sage leaves. They'll crackle and crisp in about 30 seconds.",
      "Add garlic slices and porcini to the brown butter. Saute for 3-4 minutes until mushrooms are golden at the edges.",
      "Add drained pasta to the skillet with a splash of pasta water. Toss everything together, adding more pasta water as needed until you have a silky, glossy sauce.",
      "Finish with lemon juice, Pecorino, and flaky salt. Serve immediately.",
    ],
    source: {
      label: "GialloZafferano, pappardelle with fresh porcini (garlic butter and parsley instead of sage)",
      url: "https://www.giallozafferano.com/social-bites/Homemade-Pappardelle-with-Porcini-Mushrooms",
    },
    allergens: "Wheat (pasta) and milk (butter, Pecorino). Many pappardelle also contain egg.",
    kitchenTip:
      "Dried porcini work well here and are easy to buy. Strain the soaking liquid through a paper filter to catch the grit, then use some of it in place of the pasta water.",
    totalTime: "30 min (plus 30 min soaking if dried)",
    servings: "4",
    tasteNote:
      "Porcini has the deepest, most intensely nutty flavor of any mushroom. Think roasted hazelnuts meets beef broth. The brown butter and sage amplify this into something almost overwhelmingly savory. The texture is dense and satisfying, like a well-cooked potato.",
  },
  {
    slug: "morels-cream-toast",
    speciesSlug: "morchella-esculenta",
    recipeName: "Morels in Cream Sauce on Toast",
    recipeIntro: "",
    ingredients: [],
    steps: [],
    allergens: "",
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
    recipeName: "Lion's Mane 'Crab Cakes'",
    recipeIntro:
      "Shred lion's mane and sauté it, and the fibers pull apart much like crabmeat. This recipe leans into that: cakes made with lion's mane instead of crab.",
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
      "Lemon wedges and tartar sauce for serving",
    ],
    steps: [
      "Shred the lion's mane by pulling it apart with your hands into thin, crab-like strands. Saute in a dry pan over medium-high heat for 5-6 minutes until moisture evaporates and edges turn golden. Let cool.",
      "In a bowl, combine the cooled lion's mane with egg, mayonnaise, mustard, Old Bay, lemon juice, green onions, and panko. Mix gently (don't compress it; you want a loose texture like crab cakes).",
      "Form into 6-8 patties, about 2cm thick. If the mixture is too wet, add more panko. Lightly coat the outside in additional panko.",
      "Heat butter in a skillet over medium heat. Cook patties for 3-4 minutes per side until golden brown. They contain raw egg, so check that the center reaches 74°C (165°F) on a food thermometer.",
      "Serve hot with lemon wedges and tartar sauce.",
    ],
    source: {
      label: "Mushroom Council",
      url: "https://www.mushroomcouncil.com/recipes/lions-mane-mushroom-crab-cakes/",
    },
    allergens: "Egg, wheat (panko), mustard, and milk if you fry in butter. Check the seasoning, mayonnaise and tartar sauce labels.",
    kitchenTip:
      "Choose lion's mane that is white and firm. Squeeze out the liquid after the first cooking, or the cakes may fall apart.",
    totalTime: "35 min",
    servings: "3-4",
    tasteNote:
      "Lion's mane tastes like lobster or crab, with a mild sweetness and a clean ocean-like undertone. Seriously. The shredded texture reinforces the illusion. When pan-fried with butter, the edges get crispy and the center stays tender.",
  },
  {
    slug: "maitake-miso-roasted",
    speciesSlug: "grifola-frondosa",
    recipeName: "Roasted Hen of the Woods with Miso Glaze",
    recipeIntro:
      "Maitake, also sold as hen of the woods, roasts well in big pieces: the thin edges crisp up while the center stays tender. The miso glaze makes it more savory still.",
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
      "Preheat oven to 220C/425F. Tear the hen of the woods into large, steak-like pieces by following the natural layers. You want pieces roughly the size of your palm.",
      "Whisk together miso, rice vinegar, maple syrup, sesame oil, neutral oil, and ginger.",
      "Arrange mushroom pieces on a parchment-lined baking sheet in a single layer, frilly side up. Brush generously with the miso glaze.",
      "Roast for 20-25 minutes until the edges are deeply browned and crispy. The thin, frilly parts will get chip-like while the thick base stays juicy.",
      "Garnish with sesame seeds and green onion. Serve as a main course with rice, or as a side.",
    ],
    source: {
      label: "Mushroom Council, roasting maitake",
      url: "https://www.mushroomcouncil.com/articles/mouthwatering-methods-for-cooking-every-mushroom-variety/",
    },
    allergens: "Soy (miso) and sesame. Some miso contains barley or wheat.",
    kitchenTip:
      "Brush off any dirt, or rinse briefly and pat dry. Keep maitake in the fridge in its own packaging or a paper bag, and throw it out if it is slimy or smells bad.",
    totalTime: "35 min",
    servings: "4",
    tasteNote:
      "Maitake has a deep, earthy flavor with a slight nuttiness. The roasted edges become intensely savory, almost like crispy bacon. The miso glaze adds sweetness and umami. The texture varies from crispy-thin at the edges to tender and succulent at the thick base.",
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
      "Saute the chopped trumpets in a dry pan over medium heat until all moisture evaporates and they smell intensely earthy (about 5 minutes). Let cool completely.",
      "Mix the cooled mushrooms into softened butter along with garlic, thyme, and salt. Roll into a log using plastic wrap and refrigerate for at least 1 hour.",
      "Season steaks with salt and pepper. Sear in a very hot cast iron pan, turning at least twice, until a food thermometer in the thickest part reads at least 63°C (145°F). Use separate boards and utensils for the raw meat.",
      "Rest steaks for 5 minutes. Slice a thick round of the black trumpet butter and place on top of each steak. Let it melt.",
    ],
    allergens: "Milk (butter).",
    kitchenTip:
      "Grit hides inside the trumpets. Slit them open, rinse them quickly and dry them well before you chop.",
    totalTime: "20 min (plus 1 hr chill)",
    servings: "4",
    tasteNote:
      "Black trumpets taste smoky, rich and a little like truffle. Mixed into butter, that depth melts into the steak juices.",
  },
  {
    slug: "chicken-of-the-woods-tacos",
    speciesSlug: "laetiporus-sulphureus",
    recipeName: "Chicken of the Woods Tacos with Lime Crema",
    recipeIntro: "",
    ingredients: [],
    steps: [],
    allergens: "",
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
      "Select the largest oyster mushroom caps. Gently press them flat between your palms to compress slightly (this helps them hold the breading).",
      "Set up a breading station: flour in one dish, beaten eggs in another, panko in a third. Season the flour with salt and pepper.",
      "Dredge each mushroom cap in flour (shake off excess), dip in egg, then press firmly into panko on both sides.",
      "Heat oil to 170C/340F in a deep pan. Fry the katsu pieces for 2-3 minutes per side until deep golden brown and hot all the way through. Drain on a wire rack.",
      "Slice into strips, arrange over shredded cabbage with rice. Drizzle with tonkatsu sauce and serve with lemon wedges.",
    ],
    allergens: "Wheat (flour, panko), egg and soy (sauce). Worcestershire sauce often contains fish.",
    kitchenTip:
      "Fry in small batches so the oil stays hot. Never taste the raw egg mixture, and throw away any egg, flour and panko left over from breading.",
    totalTime: "25 min",
    servings: "2-3",
    tasteNote:
      "Oyster mushrooms have a mild, slightly anise-like flavor. The taste is gentle, almost delicate, which makes them a perfect blank canvas for bold seasonings. In katsu form, the crispy panko contrasts with the silky mushroom inside. Think of a chicken nugget, but softer and more interesting.",
  },
];

/** Recipes shown in lists, search and the sitemap. */
export const ACTIVE_RECIPES = RECIPES.filter((r) => !r.hold);

export function getRecipeBySlug(slug: string): RecipeEntry | undefined {
  return RECIPES.find((r) => r.slug === slug);
}
