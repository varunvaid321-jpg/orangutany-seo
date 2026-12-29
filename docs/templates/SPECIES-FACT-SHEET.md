# Fact sheet: COMMON NAME

Status: incomplete
Slug: genus-species
Filled in: DATE

Rules for filling this in:
- One species per sheet. Fill in every line. Open every source yourself on the day you fill it in.
- Write only what the source says, with its numbers and units. If two sources differ, give both and say which is which.
- If a line can't apply (a truffle has no cap), write "Not applicable: " and the reason. The page then leaves that part out. Never on safe.label, safe.effects or a look-alike's danger or differences. If you can't find a fact, leave the line empty and the status "incomplete", and say what is missing at the end. Never guess, and never write a fact from memory.
- **Two sources** means two different publishers, neither copying the other.
- Doesn't count as a source: Wikipedia, Reddit, social media, videos, shops, AI answers, and our own site. Use them only to find a real source.
- Good sources: museums, universities, herbariums, mycological societies, poison centres, health and forestry agencies, journals, and named field guides such as MushroomExpert and First Nature.
- Set the status to "complete" only when `npx tsx scripts/check-species-template.ts --sheet FILE` reports no problems.

## Facts

| Line | Fact | Sources |
| --- | --- | --- |
| id.common |  |  |
| id.scientific |  |  |
| id.synonyms |  |  |
| id.classification |  |  |
| id.gbif |  |  |
| id.inat |  |  |
| id.duplicates |  |  |
| why.search |  |  |
| ident.cap |  |  |
| ident.underside |  |  |
| ident.stem |  |  |
| ident.flesh |  |  |
| ident.print |  |  |
| ident.smell |  |  |
| where.habitat |  |  |
| where.season |  |  |
| where.range |  |  |
| safe.label |  |  |
| safe.effects |  |  |
| la1.name |  |  |
| la1.danger |  |  |
| la1.shared |  |  |
| la1.diff1 |  |  |
| la1.diff2 |  |  |
| la1.misleads |  |  |
| la1.page |  |  |
| la2.name |  |  |
| la2.danger |  |  |
| la2.shared |  |  |
| la2.diff1 |  |  |
| la2.diff2 |  |  |
| la2.misleads |  |  |
| la2.page |  |  |
| know.1 |  |  |
| know.2 |  |  |
| only.here |  |  |
| name.meaning |  |  |
| story.1 |  |  |

### What each line needs

| Line | What to write |
| --- | --- |
| id.common | The name most guides use, then other English names |
| id.scientific | The accepted name with its author. Must be the name in GBIF today |
| id.synonyms | Older names a reader may still meet |
| id.classification | Kingdom, phylum, class, order, family, genus |
| id.gbif, id.inat | The ID numbers, looked up, never guessed |
| id.duplicates | The names you searched with `npm run species:find -- "name"`, older names included, and the result |
| why.search | The search this page answers, with its figures and where they came from |
| ident.cap | Width in cm, shape young and old, colour, surface, edge |
| ident.underside | Gills, pores, spines, ridges or smooth. Colour, spacing, how it meets the stem, any staining |
| ident.stem | Height and thickness in cm, colour, surface, ring, base, cup |
| ident.flesh | Colour when cut, any change and how long it takes, any milk |
| ident.print | Spore print colour |
| ident.smell | Smell only. Never taste |
| where.habitat | Partner tree or what it feeds on, and the ground it grows from |
| where.season | Months, and the country they are true for |
| where.range | Where it is native, where it was brought, and where records are doubtful |
| safe.label | One label and a full stop, then why: edible, edible-with-caution, inedible, psychoactive, toxic, deadly or unknown. **Two sources.** If they disagree, use the more cautious one. Write "unknown" when the sources you found describe the mushroom and none rates it |
| safe.effects | What it does, how soon, and to whom. For an edible species, who should avoid it and any reported harm. **Two sources** |
| la1 to la4 | Two to four look-alikes, the most dangerous first. Copy the la2 lines for la3 and la4 |
| la.danger | deadly, toxic or other and a full stop, then why. **Two sources** |
| la.shared | What makes people mix them up |
| la.diff1, la.diff2 | Two different features you can see, true of both species, saying what each one has. **Two sources each** |
| la.misleads | When those features fail: worn off, buried, faded, or the same in young ones |
| la.page | The slug of its page in our guide, or "No page yet" |
| know.1, know.2 | Two things that are true of this species and not of its relatives. They must be worth telling a friend |
| only.here | One line: the fact, record or photo that only our page has. For a photo, start with "Photo:" and its file name. If you can't fill this in, the page isn't built |
| name.meaning | What the scientific name means |
| story.1 to story.3 | Optional. A true story about this species, with the exact page that tells it, not a home page. Leave it empty or delete the line if there is none |

## Photos

A species without good photos for every required view doesn't get a page yet. Set the status to "incomplete" and say which view is missing.

| View | File | Source page | Author | Licence | Size | Sharpness | Species confirmed by | Whole in frame |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

| Rule | Minimum |
| --- | --- |
| Views | full, cap, underside, stem and habitat. One different photo for each. cut as well when milk, staining, or a hollow or solid inside separates it from a look-alike. When a stain shows on the outside, a photo of the bruised surface counts instead of cut: it must clearly show the color change. Add "Bruised: the pores, black where touched" to its "Species confirmed by" cell. A part marked "Not applicable" needs none |
| Size of the full view | 1920 pixels on the long side and 1200 on the short side |
| Size of the others | 1600 pixels on the long side and 1000 on the short side |
| Sharpness | 300 or more, from the check script. Then look at it at full size |
| File weight | 2,000 KB or less, saved as JPEG at quality 85 to 90. Never enlarge a small photo |
| Licence | CC0, public domain, CC BY or CC BY-SA. Nothing marked NC or ND |
| Credit | A named author, the source page and the licence link |
| Species | iNaturalist Research Grade with 2 or more others agreeing, or a museum, herbarium, university or agency. For the cut view only, the photographer's own name for it will do if the reviewer can see the features on this sheet |
| In frame | No mushroom cut off by the edge, in any photo. Look at all four edges at full size, then write "yes" in the last column |
| Place | Taken where the species is known to grow |

Each photo must show: **full** the whole mushroom from the side, cap and stem. **cap** the top, filling at least a third of the picture. **underside** the gills, pores or spines and where they meet the stem. **stem** the whole stem with its base out of the ground. **cut** cut top to bottom. **habitat** where it grows, uncut and unpicked.

Turned down: list photos you rejected and why, so nobody picks them again.

## Sources

| Source | Title | Publisher | Link | Opened |
| --- | --- | --- | --- | --- |

## Missing

What is still missing, or "Nothing".
