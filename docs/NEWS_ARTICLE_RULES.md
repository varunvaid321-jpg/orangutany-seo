# News article rules (Varun, Dec 19 2026)

Every news article must follow these before a preview goes to Varun.

## Photos
1. **Natural, National Geographic level.** Real field photos in the mushroom's habitat, sharp, well lit, the mushroom clearly the subject. Reject anything that looks staged or fake: dug-up specimens covered in dirt, cultivation beds, food or cooked mushrooms, trees or people, drawings, collages, watermarks.
2. **Show the species as people meet it.** The hero shows a fully grown adult with the typical size and shape (a death cap: cap opened wide). Young stages only where the story is about them.
3. **Whole, never cropped or covered.** Labels sit below the photo, never over the mushroom. One exception (Varun, Dec 19 2026): in a look-alike pair, a detail crop is allowed when it is the only way to show the telling feature on a phone (e.g. turkey tail pores), and the caption must say "cropped detail".
4. **Never the same photo twice on a page**, related cards included. The test compares the image files themselves.
5. **Rights:** our own, Wikimedia Commons, or iNaturalist CC0 / CC BY / CC BY-SA only; credited in the caption; never copied from news sites.
6. **Top-model visual review** of every photo on the page (and on articles it links to) before the preview, plus my own look at each.

## Look-alike pairs
7. Use the same labels as the comparison pages, through `components/news/news-species-photo.tsx`: red with a warning sign and words for poisonous species ("Deadly: poisonous", "Toxic: poisonous"), grey "Edible species" for edible ones. **Never a tick**, and no symbol without words: a label is not permission to eat. The label comes from our species record, sits below the photo and never on it. Only label photos that help tell species apart; no label when the species is not rated or the photo is about something else. If the edible one is the kind sold in shops, say so in the caption. Look-alike photos use the same orientation so neither has empty bands. `npm run check:news` fails on a tick, and on an article with look-alike photos that does not use the component; `npm run check:news-page` checks the labels on a real page, from the example in `scripts/news-label-example/`. (Changed Dec 24 2026: Varun left the choice to Daffy and Doof, both agreed. The two articles already live, Pasadena and Toronto, stay as they are until Varun decides.)

## Safety and facts
8. Never say or imply a wild mushroom is safe to eat. End the scan block with "Never eat a wild mushroom based on an app, a photo or an article."
9. Every figure from the official agency's own current page; poison numbers checked on each agency's site the same day.
10. Top-model fact-check of every claim and quote before the preview.

## Process
11. Preview link on a phone first; merge and deploy only after Varun says yes.
12. Byline: always visible under the headline and dek, linking to the author page, and on the /news card (the `author` field in components/news/news-list.ts is required). Author is whoever Varun names (the first article: Sofia Andersson). Never Orangutany Team.
13. Label colours must stand out against whatever is behind them (no red label on a red background). Small labels, never over any part of the mushroom or the text.
14. Image selection is expert level and slow: shortlist several candidates per spot, look at each at full size, top-model review, then my own check. Never rush photos.
15. Never two photos of the same specimen or scene on one page (a close shot and a wide shot of the same mushrooms count as a repeat).
