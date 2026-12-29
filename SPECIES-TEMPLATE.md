# Species page template

Every new species page follows this template exactly. Same sections, same order. `npm run check:species` rejects a page that doesn't.

Write plain, specific and sourced. Lengths below are a guide: a short section is fine, padding is not.

- Blank sheet to fill in: `docs/templates/SPECIES-FACT-SHEET.md`
- Which field goes where: `scripts/fixtures/made-up-species.ts`. It is made-up test data, not a real mushroom. Copy its shape, never its text
- Comparisons: `docs/templates/COMPARISON-FACT-SHEET.md`

Pages written before this template are listed in `data/species/pre-template-slugs.json`. They stay as they are: small additions and corrections in place, nothing removed or restructured. Never add a slug to that list.

## Who does what

1. **Content planner** picks the species and fills in the fact sheet: every fact, every source, every photo.
2. **Dev QA** reviews the sheet. Nothing gets built from a sheet that hasn't passed.
3. **Builder** turns the sheet into the page. The builder adds no facts. If something is missing, the sheet goes back.
4. **Dev QA** checks the page with its own references, without seeing the builder's conclusions first. The **mycologist** settles a question that stays open.
5. The **coordinator** releases it under the project's rules for wording about eating, poisoning and look-alikes.

## The page, in order

| # | Section | Usual words | What it says | Sheet lines | Photo |
| --- | --- | --- | --- | --- | --- |
| 1 | Name and label | none | Common name, scientific name, the edibility label. Names any toxic or deadly look-alike straight away | id, safe.label, la.danger | none |
| 2 | Main photo | caption up to 20 | The whole mushroom where it grows, with the warning under it | none | full |
| 3 | In short | 40 to 70 | Opens with a true, sourced hook: the thing about this species that makes people read on. Then what it looks like, where it grows, its danger, and every toxic or deadly look-alike by name | ident, where, safe, la.danger | none |
| 4 | At a glance | up to 14 a row | Six rows: size, underside, spore print, grows with, season, range | ident, where | none |
| 5 | How to identify it: cap | 15 to 55 | Size in cm, shape young and old, colour, surface, edge | ident.cap | cap |
| | underside | 15 to 55 | Gills, pores or spines. Colour, spacing, how they meet the stem | ident.underside | underside |
| | stem and base | 15 to 55 | Size in cm, colour, ring, base, cup | ident.stem | stem |
| | cut open | 10 to 45 | Flesh colour, any change and how long it takes, any milk | ident.flesh | cut, when it matters |
| | spore print | 2 to 30 | Colour | ident.print | none |
| | smell | 2 to 25 | Smell only, never taste | ident.smell | none |
| 6 | Look-alikes | 35 to 85 each | Two to four, the most dangerous first. Rules below | la1 to la4 | matched pair |
| 7 | Can you eat it, or how poisonous is it | 40 to 110 | Rules below | safe | none |
| 8 | Where: habitat | 15 to 55 | Partner tree or food source, and the ground | where.habitat | habitat |
| | when | 8 to 40 | Months, and the country they are true for | where.season | none |
| | range | 12 to 55 | Native, introduced and doubtful areas. Distribution map | where.range | map |
| 9 | Worth knowing | 80 to 180 | What is true of this species and not of its relatives. Then up to three stories, if there are any | know, only.here, story | none |
| 10 | Names and classification | 20 to 65 | What the name means, older names, the family | id, name.meaning | none |
| 11 | Sources | four or more | Numbered. Every section above links to the ones it used | Sources | none |
| 12 | Related | none | Built by the page itself | none | none |

Every section is required, but not every story. If the species doesn't have a part, such as the cap of a truffle, the sheet says "Not applicable: " and why, and the page leaves out that part, its row in the table and its photo. Leave the field empty and write nothing about it. The template has no fun facts, no "people also search for" and no FAQ.

## Where the danger must show

A reader may see only one of these places, so each carries the warning by itself. The check refuses a page that misses one.

| Place | What it says |
| --- | --- |
| Label at the top | The label from the sheet, with "Edibility unknown" when that is the honest answer |
| In short | What makes this species dangerous, if it is, its `cautionLine` word for word, and the name of every toxic or deadly look-alike with "poisonous" or "deadly" in the same sentence |
| Under the main photo | A warning on every page, edible ones too. An edible or inedible species gets "Do not use a photo to decide whether to eat a wild mushroom", and first that it has a poisonous or deadly look-alike when it has one. The page adds it |
| Under every photo of the species | The label for a toxic, deadly, psychoactive, edible-with-caution or unknown species, the main photo included. With a `cautionLine`, the whole line, such as people getting ill even after cooking. The page adds it |
| Search description | The warning and the name of every toxic or deadly look-alike, first, within 160 characters. The page builds it. If they don't fit, write `searchText` with all of them, by the same rules as In short. Never "Edible" there |
| Look-alikes | The most dangerous first, with their labels. The first sentence says "poisonous" or "deadly" before the differences |

## Three lines that decide whether the page is worth building

- **Only here.** The sheet names one fact, record or photo that only our page has (`only.here`). If it's empty, the page isn't built.
- **Stories.** Optional, none to three. Each links to the exact page that tells it. No link, no story.
- **Byline.** One of the guide's existing author names, Orangutany Team included. No invented experience, credentials or quotes under any name.

## Look-alikes

- At least one has its own page, and that page lists this species back. That's what creates the comparison page and its button.
- The first sentence states the danger, then the difference: "The deadly X has ..., while Y has ...". It names both mushrooms and at least two differences. Scan results in the app show that sentence and nothing else.
- Then say what the two share ("Both ..."), and what can mislead: features that wear off, get buried, fade, or look the same in young ones.
- Never let one feature decide, and never let a missing one clear a dangerous look-alike. "No ring, so it isn't X" is wrong when rings fall off.
- Every difference has two sources from two publishers.
- When the look-alike has a page, write one opening for the comparison page (`opening`). It starts with the features that separate the two and replaces the two species notes there.
- When the look-alike has a page, show a matched pair of photos (`pair`): the same part of both mushrooms, with the feature visible on one and absent on the other. If both have that feature, choose another. The second photo must also be sharp and large enough.

## Eating and poisoning

- Both lines on the sheet are required for every species, edible ones too: the label, and what the mushroom does to people. So are at least two look-alikes. A sheet without them fails the check.
- The label is the one on the approved sheet, and the check compares them: edible, edible-with-caution, inedible, psychoactive, toxic, deadly or unknown. If sources disagree, use the more cautious one.
- Never say or suggest that a wild mushroom is safe to eat, and no green label or tick. No cooking advice, no praise for the flavour, no tasting.
- **Edible or edible-with-caution:** what sources record, who should avoid it, what harm has been reported, and what people confuse it with.
- **Unknown** ("Edibility unknown"): when no good source rates it. Say that it is unknown and that this is no sign it is harmless. Never leave the label out, and never guess one.
- **Inedible:** why.
- **Toxic or deadly:** what it does, how soon it starts, how serious it gets, and that feeling better can be misleading where the source says so.
- **Psychoactive:** never an edible label. Set `psychoactive: true`, and `deadlyLookalikes: true` when a source names a deadly look-alike.
- **Edible-with-caution** always has a `cautionLine`: what the caution is about for this species, with a source, in one short sentence. If people get ill even after cooking, it says that.
- **Scan link:** one, after the look-alikes. Never in the eating or poisoning section.
- **Pro offer:** never on a toxic or deadly page.

## Photos

A species without good photos for every required view doesn't get a page yet.

| Rule | Minimum |
| --- | --- |
| Views | full, cap, underside, stem, habitat. One photo each, all different. Cut as well when milk, staining or the inside separates it from a look-alike. The check requires it for milk and staining, the reviewer for the inside. When a stain shows on the outside, a photo of the bruised surface counts instead: it must clearly show the color change, and its caption says what was bruised ("Pores bruised black"). A part the species doesn't have needs no photo |
| Full view | 1920 x 1200 pixels |
| Other views, and both photos in a pair | 1600 x 1000 pixels |
| Sharpness | 300, from the check script. Then look at it at full size |
| File weight | 2,000 KB at most. Never enlarge a small photo |
| Licence | CC0, public domain, CC BY or CC BY-SA |
| Credit | Named author, source page and licence link |
| Species | iNaturalist Research Grade with two or more others agreeing and nobody disagreeing, or a museum, herbarium, university or agency. If a close species looks the same in the photo, the caption says so. If that species is more dangerous than this page's label, the photo needs a microscope, DNA or a named specialist's identification, or it stays out |
| How it was identified | When the sheet gives a line on it, the photo carries it in `identified`, word for word. It stands under the caption and doesn't count toward its 20 words |
| In frame | No mushroom cut off by the edge, in any photo. Whoever fills in the sheet looks at all four edges and writes "yes" for each photo |
| Place | Where the species is known to grow |
| On the page | Shown whole, never cropped to fill a box, with no label on top of the photo. The page does this |

No drawings, microscope pictures, spore prints alone, or lab shots with letters burned in. The sharpness score can't tell a sharp mushroom from sharp leaves behind it, so someone still has to look.

To measure photos before choosing: `npx tsx scripts/check-species-template.ts --measure photo1.jpg photo2.jpg`

## Writing

- Plain, specific, sourced. Real measurements, no hype such as "one of the most", "prized" or "stunning". Every number must be on the fact sheet.
- Each page says something only true of its species. Nine or more words in a row shared with another species page fails, even with the name swapped.
- If two species would get the same page, one of them doesn't need a page yet.
- Wikipedia, Reddit, social media, shops, AI answers and our own site are not sources.
- Don't invent people, quotes or stories.

## Building the page

1. Run `npm run species:find -- "name"` for the common, scientific and older names. If the species has a page, stop. If it says POSSIBLE DUPLICATE, stop too: sources can disagree on whether two names are one mushroom, and the mycologist settles that before a page is started.
2. Copy the approved sheet to `data/fact-sheets/<slug>.md`.
3. Write `data/species/<slug>.ts` with `template: 2`. Use `scripts/fixtures/made-up-species.ts` for the shape. Leave `funFacts` and `seoQueries` empty.
4. Add it to `data/species/index.ts`, and add the look-alike entry on the other species' page. Then run `npm run species:update`, which looks up its older names and adds it to `docs/SPECIES-LIST.md`.
5. Make the map with `python3 scripts/curated-repair.py --map <slug>`. Without `--map` the script also replaces the page's photos. It stores a fingerprint of the picture, and the check refuses any other picture: moved dots, or another mushroom's map. Open it, and check it against `where.range`. `docs/DESIGN_LOCKS.md` has the method. No other way of making maps is allowed.
6. Run `npx tsx scripts/check-species-template.ts <slug>`, `npm run check` and `npm run build`.
7. Open the page on a phone width and a desktop width and look at every photo.
8. After it's live, update `species-lookup.json` in the app repo with `scripts/regenerate-species-lookup.sh`, so scans link to the page.

## What the script can't check

It can't tell whether a fact is true, whether a photo shows the right species or cuts one off, or whether a pair really shows the difference. Dev QA does that.
