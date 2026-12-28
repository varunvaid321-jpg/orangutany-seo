/**
 * Who gets the emergency numbers because of a poisonous look-alike? Checks lib/poison-lookalikes.ts.
 * Run: npx tsx scripts/test-poison-box.ts
 */
import { allSpecies, getSpeciesBySlug } from "../data/species";
import { hasPoisonousLookAlike, isListedAsPoisonous, pageOf, poisonousLookAlikes, canMakePeopleIll } from "../lib/poison-lookalikes";
import type { SpeciesRecord } from "../lib/types";

let checks = 0;
let failed = 0;
const ok = (good: boolean, what: string) => {
  checks++;
  if (!good) {
    failed++;
    console.log("FAIL:", what);
  }
};

/** An invented mushroom with only these look-alikes. No page of ours names it. */
const invented = (...lookAlikes: { name: string; slug?: string }[]): SpeciesRecord => ({
  ...allSpecies[0],
  slug: "invented-mushroom",
  scientificName: "Inventus inventus",
  lookAlikes: lookAlikes.map((l) => ({ ...l, distinction: "" })),
});

// Shown
for (const [what, name, slug] of [
  ["by its link", "Any name", "galerina-marginata"],
  ["by its Latin name when the link is missing", "Death Cap (Amanita phalloides)"],
  ["when the link leads nowhere", "Death Cap (Amanita phalloides)", "no-such-page"],
  ["in capitals", "DEATH CAP (AMANITA PHALLOIDES)"],
  ["on the list, without a page", "Angel Wings (Pleurocybella porrigens)"],
  ["a whole group", "Cortinarius species (violet Corts)"],
  ["a whole group, shortened", "Webcaps (cortinarius spp. et al.)"],
  ["one kind of a listed group", "Cortinarius clandestinus"],
  ["a variety", "Lilac Fibrecap (Inocybe geophylla var. lilacina)"],
] as [string, string, string?][]) {
  ok(hasPoisonousLookAlike(invented({ name, slug })), `should show: ${what} (${name})`);
}
ok(hasPoisonousLookAlike(invented({ name: "Porcini (Boletus edulis)" }, { name: "Entoloma species" })), "should show: one poisonous among harmless ones");

// Not labelled toxic, but can make people ill
ok(allSpecies.filter(canMakePeopleIll).length === 3, "Common Ink Cap, Magpie Inkcap and Clouded Funnel should show the numbers");

// Not shown
for (const [what, name, slug] of [
  ["harmless, with a page", "Porcini (Boletus edulis)", "boletus-edulis"],
  ["harmless, without a page", "Bear's Head Tooth (Hericium americanum)"],
  ["only part of a word", "Cortinariusoides falsus"],
] as [string, string, string?][]) {
  ok(!hasPoisonousLookAlike(invented({ name, slug })), `should not show: ${what} (${name})`);
}
ok(!hasPoisonousLookAlike(invented()), "should not show: no look-alikes");

// Both ways: when a poisonous page names a mushroom, that mushroom's page shows the numbers too
for (const s of allSpecies.filter((x) => x.edibility === "deadly" || x.edibility === "toxic")) {
  for (const l of s.lookAlikes) {
    const page = pageOf(l);
    if (page) ok(hasPoisonousLookAlike(page), `${page.slug} should show: ${s.slug} names it`);
  }
}

// Deadly ones come first
const field = poisonousLookAlikes(getSpeciesBySlug("agaricus-campestris")!);
ok(field[0]?.deadly === true && field.some((l) => !l.deadly), "Field Mushroom: deadly look-alikes first");

// Look-alikes without a page that do not count as poisonous: edible, not worth eating, or not known to poison people.
// Read one by one on December 23, 2026.
const notCounted = new Set(
  `
  Bear's Head Tooth (Hericium americanum)
  Beech Woodwart (Hypoxylon fragiforme)
  Berkeley's Polypore (Bondarzewia berkeleyi)
  Birch Mazegill (Lenzites betulinus)
  Bitter Oyster (Panellus stipticus)
  Black Bulgar (Bulgaria inquinans)
  Black-staining Polypore (Meripilus sumstinei)
  Blushing Bracket (Daedaleopsis confragosa)
  Blushing Milk Cap (Lactarius controversus)
  Brown Funnel Cap (Infundibulicybe gibba)
  Brumale Truffle (Tuber brumale)
  Burnt or Burl Wood
  Chinese Black Truffle (Tuber indicum)
  Chlorociboria aeruginosa
  Chrysomphalina chrysophylla
  Clathrus archeri (Devil's Fingers)
  Clavulinopsis coral fungi
  Clustered Bonnet (Mycena inclinata)
  Collared Parachute (Marasmius rotula)
  Colus hirudinosus (Stinky Squid)
  Common Stump Brittlestem (Psathyrella piluliformis)
  Conifer Tuft (Hypholoma capnoides)
  Coprinellus domesticus (Firerug Inkcap)
  Cordyceps / Ophiocordyceps species
  Cramp Ball Lookalike (Annulohypoxylon thouarsianum)
  Crepidotus species
  Crested Coral (Clavulina coralloides)
  Crimped Gill (Plicaturopsis crispa)
  Crimson Waxcap (Hygrocybe punicea)
  Dead Man's Foot (Pisolithus tinctorius)
  Dead Moll's Fingers (Xylaria longipes)
  Depressed Hedgehog (Hydnum umbilicatum)
  Devil's Urn (Urnula craterium)
  Dry Rot (Serpula lacrymans)
  Elegant Stinkhorn (Mutinus elegans)
  Elm Oyster (Hypsizygus ulmarius)
  Exidia glandulosa (Black Witches' Butter)
  False Turkey Tail (Stereum ostrea)
  Firerug Inkcap (Coprinellus domesticus)
  Golden Waxcap (Hygrocybe chlorophana)
  Green Russula Mould (Hypomyces luteovirens)
  Grey Spotted Amanita (Amanita excelsa var. spissa)
  Grey Spotted Amanita (Amanita excelsa)
  Grisette (Amanita vaginata)
  Grooved Bonnet (Mycena polygramma)
  Hairy Bracket (Trametes hirsuta)
  Hare's Foot Ink Cap (Coprinopsis lagopus)
  Harrya chromapes (Chrome-footed Bolete)
  Hemlock Varnish Shelf (Ganoderma tsugae)
  Hygrocybe miniata (Vermilion Waxcap)
  Lactarius chelidonium
  Lactarius deterrimus (False Saffron Milk Cap)
  Lactarius paradoxus
  Lactarius salmonicolor
  Leccinum vulpinum (Foxy Bolete)
  Liver-colored Polypore (Ganoderma species)
  Lurid Bolete (Suillellus luridus)
  Matsutake Look-alike (Tricholoma caligatum)
  Mealy Tooth (Hydnellum ferrugineum)
  Mottled Bolete (Leccinum variicolor)
  Mutinus elegans (Elegant Stinkhorn)
  Mycena inclinata (Clustered Bonnet)
  Mycena sanguinolenta (Bleeding Bonnet)
  Mycena species
  Mycena species (Bonnets)
  Naematelia aurantia
  Net-like Tremella (Tremella reticulata)
  Ochre Bracket (Trametes ochracea)
  Ochre Spreading Tooth (Steccherinum ochraceum)
  Ophiocordyceps gracilis
  Ophiostoma (Blue Stain Fungi)
  Orange Club Fungi (Clavulinopsis species)
  Orange Grisette (Amanita crocea)
  Orange Jelly (Dacrymyces chrysospermus)
  Oregon White Truffle (Tuber oregonense)
  Panaeolus antillarum (White Dung Mushroom)
  Panaeolus papilionaceus (Petticoat Mottlegill)
  Panaeolus semiovatus (Egghead Mottlegill)
  Parrot Waxcap (Gliophorus psittacinus)
  Pear-shaped Puffball (Apioperdon pyriforme)
  Peppery Milkcap (Lactarius piperatus)
  Phallus ravenelii (Ravenel's Stinkhorn)
  Piptoporus (synonym)
  Pleated Inkcap (Parasola plicatilis)
  Pluteus cervinus (Deer Shield)
  Protostropharia semiglobata (Dung Roundhead)
  Purple-Spored Puffball (Calvatia cyathiformis)
  Purplepore Bracket (Trichaptum abietinum)
  Ramaria stricta (Strict-branch Coral)
  Red-banded Polypore (Fomitopsis pinicola)
  Ridged Tooth (Hydnellum scrobiculatum)
  Ringless Honey Mushroom (Desarmillaria tabescens)
  Russula crustosa
  Russula delica
  Russula integra
  Russula ionochlora
  Russula parvovirescens
  Sessile Reishi (Ganoderma sessile)
  Shingled Hedgehog (Sarcodon imbricatus)
  Sinuous Chanterelle (Craterellus cinereus)
  Smooth Black Truffle (Tuber macrosporum)
  Sordid Blewit (Collybia sordida)
  Southern Bracket (Ganoderma australe / adspersum)
  Sparassis spathulata (Eastern Cauliflower Mushroom)
  Stereum complicatum (Crowded Parchment)
  Stereum gausapatum (Bleeding Oak Crust)
  Strict-branch Coral (Ramaria stricta)
  Stropharia ambigua (Questionable Stropharia)
  Suillus bovinus (Bovine Bolete)
  Suillus bovinus (Jersey Cow Bolete)
  Suillus collinitus
  Sweetbread Mushroom (Clitopilus prunulus)
  Tiered Tooth (Hericium cirrhatum)
  Tolypocladium capitatum
  Train Wrecker (Neolentinus lepideus)
  Velvet Rollrim (Tapinella panuoides)
  Velvet-top Fungus (Phaeolus schweinitzii)
  Vermilion Waxcap (Hygrocybe miniata)
  Volvopluteus gloiocephalus (Stubble Rosegill)
  Western Matsutake (Tricholoma murrillianum)
  White Jelly Fungus (Ductifera pululahuana)
  White King Bolete (Boletus barrowsii)
  White-pored Chicken of the Woods (Laetiporus cincinnatus)
  Willow Bracket (Phellinus igniarius)
  Wrinkled Crust (Phlebia radiata)
  Xerocomellus porosporus
  Xerocomus subtomentosus (Suede Bolete)
  Yellow Patches (Amanita flavoconia)
  Yellow Stagshorn (Calocera viscosa)
`
    .split("\n")
    .map((n) => n.trim()),
);
for (const s of allSpecies) {
  for (const l of s.lookAlikes) {
    ok(
      Boolean(pageOf(l)) || isListedAsPoisonous(l.name) || notCounted.has(l.name),
      `${s.slug} names "${l.name}", which has no page. Is it poisonous? Then add it to lib/poison-lookalikes.ts, otherwise to the list in this file.`,
    );
  }
}

console.log(`poison box: ${checks - failed}/${checks} pass, ${allSpecies.filter(hasPoisonousLookAlike).length} pages have a poisonous look-alike`);
process.exit(failed ? 1 : 0);
