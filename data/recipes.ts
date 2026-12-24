export type RecipePhoto = {
  /** File in public/articles/cooking-wild-mushrooms, always shown whole. */
  file: string;
  width: number;
  height: number;
  alt: string;
  /** Only when the picture needs a word. */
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
    /** The raw mushroom: top of the page. */
    ingredient?: RecipePhoto;
    /** Each one under the step it belongs to (1 = first step). */
    cooking?: (RecipePhoto & { step: number })[];
    /** The finished plate of this very dish: after the last step, and on the recipe card. */
    dish?: RecipePhoto;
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
      ingredient: {
        file: "chanterelles.jpg",
        width: 1400,
        height: 934,
        alt: "Fresh golden chanterelles with rosemary and thyme on a wooden board",
        by: "Lillian Katrine Kofod",
        url: "https://www.pexels.com/photo/12658690/",
        licence: "Pexels",
      },
      cooking: [
        {
          file: "chanterelles-in-the-pan.jpg",
          width: 1400,
          height: 934,
          alt: "Chanterelles turning golden in a black frying pan",
          step: 1,
          by: "Natalia Sevruk",
          url: "https://www.pexels.com/photo/32810836/",
          licence: "Pexels",
        },
      ],
      dish: {
        file: "chanterelle-risotto-wide.jpg",
        width: 1400,
        height: 1050,
        alt: "Golden saffron risotto with fried chanterelles on a white oval plate",
        by: "Nadin Sh",
        url: "https://www.pexels.com/photo/28442559/",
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
      ingredient: {
        file: "porcini.jpg",
        width: 1000,
        height: 1333,
        alt: "A pile of fresh porcini with brown caps and thick pale stems",
        by: "Nadin Sh",
        url: "https://www.pexels.com/photo/18363394/",
        licence: "Pexels",
      },
      cooking: [
        {
          file: "cleaning-porcini.jpg",
          width: 1200,
          height: 1200,
          alt: "A cook in an apron cleaning large porcini with a small knife",
          step: 1,
          by: "Boryslav Shoot",
          url: "https://www.pexels.com/photo/14164518/",
          licence: "Pexels",
        },
        {
          file: "porcini-browned.jpg",
          width: 1280,
          height: 855,
          alt: "Close view of porcini pieces fried golden brown with herbs",
          step: 4,
          by: "Xtendo",
          url: "https://pixabay.com/photos/food-cooking-mushrooms-4564419/",
          licence: "Pixabay",
        },
      ],
      dish: {
        file: "porcini-pappardelle-close.jpg",
        width: 1400,
        height: 1050,
        alt: "Pappardelle with mushrooms and a pile of grated cheese in a white bowl",
        by: "Sylwester Ficek",
        url: "https://www.pexels.com/photo/11041859/",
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
    slug: "lions-mane-sandwich",
    speciesSlug: "hericium-erinaceus",
    recipeName: "Crispy Lion's Mane Sandwich",
    recipeIntro:
      "Thick slices of lion's mane turn tender inside and crisp outside, much like a fried fish or chicken sandwich. Tomato, arugula and toasted seeded bread do the rest.",
    ingredients: [
      "350g fresh lion's mane",
      "2 tbsp neutral oil, plus more for frying",
      "60g all-purpose flour",
      "2 eggs, beaten",
      "80g panko breadcrumbs",
      "1/2 tsp smoked paprika",
      "6 slices of seeded bread, toasted",
      "1 large tomato, sliced",
      "A handful of arugula",
      "4 tbsp mayonnaise mixed with 1 tbsp lemon juice",
      "Salt and black pepper",
    ],
    steps: [
      "Trim the base and cut the lion's mane into slices about 1.5cm thick. Smaller offcuts can go in the pan too.",
      "Heat the oil in a wide pan over medium heat. Lay in the slices, press them gently with a spatula and cook 4-5 minutes per side, until their liquid is gone and they are golden. Season with salt and pepper and let them cool a little.",
      "Put the flour, the eggs, and the panko mixed with the paprika in three dishes. Turn each slice in flour, then egg, then panko, pressing the crumbs on.",
      "Heat 1cm of oil to 170°C (340°F). Fry the slices 2-3 minutes per side until deep golden and hot all the way through. Drain on a rack.",
      "Spread the toast with the lemon mayonnaise. Stack arugula, tomato and the crisp lion's mane, close the sandwich and serve hot.",
    ],
    kitchenTip:
      "Do not skip the first browning. Lion's mane holds a lot of water, and a dry slice keeps its crust crisp.",
    totalTime: "40 min",
    minutes: 40,
    servings: "3",
    tasteNote:
      "Lion's mane is mild and slightly sweet, with a tender, fibrous bite a little like crab or white fish.",
    photos: {
      ingredient: {
        file: "lions-mane.jpg",
        width: 1024,
        height: 576,
        alt: "One large white lion's mane mushroom with soft spines on dark wood",
        by: "GoryanGorg",
        url: "https://www.flickr.com/photos/26486929@N08/48195924806/",
        licence: "CC BY 2.0",
      },
      cooking: [
        {
          file: "slicing-lions-mane.jpg",
          width: 960,
          height: 682,
          alt: "A lion's mane mushroom cut into thick slices on a wooden board",
          step: 1,
          by: "Penny Firth, Mushroom Observer",
          url: "https://commons.wikimedia.org/wiki/File:2012-01-06_Hericium_erinaceus_(Bull.)_Pers_193778.jpg",
          licence: "CC BY-SA 3.0",
        },
        {
          file: "lions-mane-browning.jpg",
          width: 1024,
          height: 768,
          alt: "Slices of lion's mane frying golden brown in a black pan",
          step: 2,
          by: "vanhookc",
          url: "https://www.flickr.com/photos/librariesrock/52941647901/",
          licence: "CC BY-SA 2.0",
        },
      ],
      dish: {
        file: "lions-mane-sandwich.jpg",
        width: 683,
        height: 1024,
        alt: "Crisp golden lion's mane with tomato and arugula between two slices of toasted seeded bread",
        by: "Diana Klimovich, Kurman Communications",
        url: "https://www.flickr.com/photos/kurmanphotos/52800477448/",
        licence: "CC BY 2.0",
      },
    },
  },
  {
    slug: "maitake-brown-butter-miso",
    speciesSlug: "grifola-frondosa",
    recipeName: "Brown Butter Maitake with Turnips and Shallot Miso",
    recipeIntro:
      "Maitake, also called hen of the woods, loves high heat: the thin edges crisp up while the center stays tender. Nutty brown butter and a sweet shallot miso make it a small feast.",
    ingredients: [
      "400g maitake, torn into large clusters",
      "2 tbsp neutral oil",
      "250g small turnips, peeled and cut into thin wedges",
      "3 shallots, finely chopped",
      "60g unsalted butter",
      "1 1/2 tbsp white miso",
      "1 tbsp rice vinegar",
      "1 tsp maple syrup",
      "3 tbsp water",
      "A handful of watercress or other small leaves",
      "Salt",
    ],
    steps: [
      "Heat 1 tbsp of the oil in a pan over medium heat. Cook the turnips with a pinch of salt for 10-12 minutes, turning, until golden and tender. Set aside.",
      "In the same pan, cook the shallots in a small piece of the butter over low heat for 6-8 minutes until soft and sweet. Stir in the miso, vinegar, maple syrup and water until smooth.",
      "Brush the maitake with the remaining oil. Grill over medium-high heat for 5-6 minutes per side, until browned at the edges and tender at the thick base. A very hot cast iron pan works too.",
      "Melt the rest of the butter in a small pan and let it foam until it smells nutty and turns golden brown, 3-4 minutes. Spoon it over the hot maitake.",
      "Spread the shallot miso on plates. Add the turnips and maitake, and finish with the leaves.",
    ],
    kitchenTip:
      "Tear the maitake instead of cutting it. Ragged edges turn crisper and hold more butter.",
    totalTime: "45 min",
    minutes: 45,
    servings: "4",
    tasteNote:
      "Maitake is earthy and a little nutty. The edges go crisp and savory while the base stays juicy.",
    photos: {
      ingredient: {
        file: "maitake.jpg",
        width: 1024,
        height: 683,
        alt: "A whole fresh maitake with layers of small brown and white caps on a blue plate",
        by: "Charles Haynes",
        url: "https://www.flickr.com/photos/haynes/300588611/",
        licence: "CC BY-SA 2.0",
      },
      cooking: [
        {
          file: "maitake-on-the-grill.jpg",
          width: 1024,
          height: 683,
          alt: "Clusters of maitake browning on a grill over glowing charcoal",
          step: 3,
          by: "eugevon",
          url: "https://www.flickr.com/photos/eugevon/26968534586/",
          licence: "CC BY-SA 2.0",
        },
      ],
      dish: {
        file: "maitake-shallot-miso.jpg",
        width: 1024,
        height: 768,
        alt: "Browned maitake with turnip pieces and small green leaves on a pale plate",
        by: "T.Tseng",
        url: "https://www.flickr.com/photos/68147320@N02/44023295940/",
        licence: "CC BY 2.0",
      },
    },
  },
  {
    slug: "creamed-black-trumpets-toast",
    speciesSlug: "craterellus-cornucopioides",
    recipeName: "Creamed Black Trumpets on Toast",
    recipeIntro:
      "Black trumpets are thin, dark and shaped like little horns, with a rich, almost smoky flavor. A quick cream sauce and thick toast let them be the star.",
    ingredients: [
      "300g fresh black trumpets (or 40g dried, soaked in hot water for 30 min)",
      "2 tbsp butter",
      "2 shallots, finely chopped",
      "1 clove garlic, finely chopped",
      "60ml dry white wine",
      "200ml heavy cream",
      "1 tsp Dijon mustard",
      "2 tbsp chopped parsley or chives",
      "4 thick slices of country bread",
      "Salt and black pepper",
    ],
    steps: [
      "Tear the trumpets open lengthwise and rinse out the grit that hides inside. Dry them well on a towel.",
      "Put the trumpets in a wide dry pan over medium heat and cook until the liquid they release has boiled off, 5-6 minutes. Add the butter, shallots and garlic and cook 5 minutes more until soft.",
      "Pour in the wine and let it bubble until almost gone. Stir in the cream and mustard and simmer 4-5 minutes until the sauce coats a spoon. Season with salt and pepper.",
      "Toast the bread until dark at the edges. Spoon the trumpets and sauce over the hot toast and scatter with the herbs.",
    ],
    kitchenTip:
      "Dried trumpets work very well here. Strain a few spoonfuls of the soaking liquid through a paper filter and add them with the cream.",
    totalTime: "30 min",
    minutes: 30,
    servings: "4",
    tasteNote:
      "Black trumpets taste smoky, rich and a little like truffle.",
    photos: {
      ingredient: {
        file: "black-trumpets-close.jpg",
        width: 1024,
        height: 683,
        alt: "Three black trumpet mushrooms growing beside moss and dry leaves",
        by: "Björn S.",
        url: "https://www.flickr.com/photos/40948266@N04/29074276793/",
        licence: "CC BY-SA 2.0",
      },
      cooking: [
        {
          file: "cleaned-black-trumpets.jpg",
          width: 1024,
          height: 683,
          alt: "Black trumpets on a kitchen counter, their curled caps and hollow stems in close view",
          step: 1,
          by: "traaf",
          url: "https://www.flickr.com/photos/traaf/8145971735/",
          licence: "CC BY-SA 2.0",
        },
      ],
      dish: {
        file: "black-trumpets-on-toast.jpg",
        width: 1024,
        height: 768,
        alt: "Creamed black trumpets and a few morels piled on thick toast on a striped plate",
        caption: "This plate also has a few morels in it. The recipe uses black trumpets only.",
        by: "Lou Stejskal",
        url: "https://www.flickr.com/photos/loustejskal/33403045092/",
        licence: "CC BY 2.0",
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
    slug: "pan-roasted-oyster-mushrooms",
    speciesSlug: "pleurotus-ostreatus",
    recipeName: "Pan-Roasted Oyster Mushrooms with Garlic and Soy",
    recipeIntro:
      "Give oyster mushrooms a hot pan and enough room, and the edges turn crisp and brown like roast chicken skin. Garlic, soy and a little lemon are all they need.",
    ingredients: [
      "500g oyster mushrooms",
      "3 tbsp olive oil",
      "2 cloves garlic, finely chopped",
      "1 1/2 tbsp soy sauce",
      "1 tbsp butter",
      "1 tsp fresh thyme leaves",
      "Squeeze of lemon juice",
      "Flaky salt and black pepper",
    ],
    steps: [
      "Cut off the tough base and tear the mushrooms into strips with your hands, along the grain.",
      "Heat the oil in a wide pan over medium-high heat. Spread the mushrooms out in one layer, in two batches if needed, and leave them alone for 4 minutes until browned underneath. Turn and cook 4-5 minutes more.",
      "Pour the soy sauce around the edge of the pan and toss. Add the butter, garlic and thyme and cook 2 minutes, until glossy and crisp at the edges.",
      "Finish with lemon juice, flaky salt and pepper. Serve at once, on their own, over rice or on toast.",
    ],
    kitchenTip:
      "Do not stir too early and do not crowd the pan. Space is what makes them crisp.",
    totalTime: "20 min",
    minutes: 20,
    servings: "3-4",
    tasteNote:
      "Oyster mushrooms are mild and slightly sweet, with a silky, meaty bite and crisp edges.",
    photos: {
      ingredient: {
        file: "oyster-mushrooms.jpg",
        width: 1000,
        height: 1498,
        alt: "Clusters of fresh oyster mushrooms with cherry tomatoes, garlic and chilies on dark wood",
        by: "Polina",
        url: "https://www.pexels.com/photo/5644975/",
        licence: "Pexels",
      },
      cooking: [
        {
          file: "tearing-oyster-mushrooms.jpg",
          width: 1000,
          height: 1500,
          alt: "Hands pulling a cluster of oyster mushrooms apart over a wooden board",
          step: 1,
          by: "cottonbro studio",
          url: "https://www.pexels.com/photo/6822590/",
          licence: "Pexels",
        },
        {
          file: "oyster-mushrooms-in-the-pan.jpg",
          width: 1400,
          height: 934,
          alt: "Soy sauce being poured from a small jug over oyster mushrooms in a black pan",
          step: 3,
          by: "cottonbro studio",
          url: "https://www.pexels.com/photo/6823597/",
          licence: "Pexels",
        },
      ],
      dish: {
        file: "pan-roasted-oyster-mushrooms.jpg",
        width: 1400,
        height: 935,
        alt: "Grilled oyster mushrooms, browned and crisp at the edges, on a round wooden plate",
        caption: "These were browned on a grill, which works too.",
        by: "Mohamed Olwy",
        url: "https://www.pexels.com/photo/36630824/",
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
