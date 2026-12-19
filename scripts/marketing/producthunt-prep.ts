/**
 * Product Hunt Launch Asset Generator
 *
 * Run: npx tsx scripts/marketing/producthunt-prep.ts
 * Output: public/marketing/producthunt-launch.md
 */

import { writeFileSync } from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "public", "marketing", "producthunt-launch.md");

const launch = `# Product Hunt Launch Kit — Orangutany

## Tagline Options (pick one, max 60 chars)
1. "Free mushroom ID guide — 143 species with safety ratings"
2. "Identify wild mushrooms safely. 143 species, real photos."
3. "AI mushroom identifier + 143 species field guide. Free."

## Description

### Short (for card)
Free mushroom identification tool with a 143-species field guide. Real field photos, look-alike warnings, safety ratings, and distribution maps. Built by foragers in Canada.

### Full (for listing page)

**What is Orangutany?**

We built Orangutany because most mushroom ID apps give you a name and nothing else. That's dangerous when a deadly Death Cap looks like an edible Paddy Straw mushroom.

Orangutany gives you:
- **AI-powered mushroom identification** from your phone photos
- **143 detailed species guides** with real field photos (not illustrations)
- **Look-alike warnings** showing exactly what you might confuse it with
- **Safety ratings** on every species (edible, caution, toxic, deadly)
- **Distribution maps** showing where each species grows worldwide
- **Fun facts and foraging stories** from the mycology community

The guide is completely free at guide.orangutany.com. The identifier app at orangutany.com gives you 3 free scans, 5/day with a free account, or unlimited with Pro.

**Who is this for?**
- Beginner foragers who want to learn safely
- Experienced foragers who want a quick field reference
- Mycology enthusiasts and nature lovers
- Anyone who found a mushroom and wants to know what it is

**Why we built this**
We kept seeing people in foraging groups posting photos asking "is this safe to eat?" and getting wrong answers. We wanted a reliable, free resource with real photos and clear safety warnings.

## Maker Comment (post immediately after launch)

Hey everyone! I'm Varun, the maker of Orangutany. We're a small team of foragers and developers based in Canada.

A few things I'm proud of:
- Every species page has real field photos, not stock images or illustrations
- Look-alike comparisons show the exact differences between dangerous pairs (like Death Cap vs Paddy Straw)
- The guide is 100% free, no paywall on any species page
- We have 143 species and adding more every week

Would love your feedback, especially on:
- Species you'd like us to add
- Any ID features that would help in the field
- Regions we should focus on (we're strongest on North American and European species right now)

Thanks for checking us out!

## Screenshots to Capture
1. Homepage hero — orangutany.com (the scan upload interface)
2. Scan results showing match cards with confidence scores
3. A species guide page — guide.orangutany.com/mushrooms/amanita-muscaria (dramatic, recognizable)
4. Look-alike comparison section on a species page
5. Distribution map on a species page
6. Mobile view of the identifier
7. The mushroom grid at guide.orangutany.com/mushrooms

## Topics to Tag
- Artificial Intelligence
- Nature
- Education
- Health
- Mobile Apps

## Best Launch Day
Tuesday, Wednesday, or Thursday. Avoid Monday and Friday.
Post at 12:01 AM PST (3:01 AM EST) for maximum exposure time.

## Pre-Launch Checklist
- [ ] Create Product Hunt maker account (producthunt.com)
- [ ] Upload logo (use appicon.svg or copper arch icon)
- [ ] Upload screenshots (7 above)
- [ ] Set launch date (pick a Tue-Thu)
- [ ] Prepare social media announcement posts
- [ ] Tell friends/family to upvote on launch day (no fake accounts)

## Post-Launch
- Respond to every comment within 1 hour
- Post on Twitter/X linking to the PH page
- Share in relevant Facebook/Discord communities
- Update orangutany.com homepage with "Featured on Product Hunt" badge
`;

writeFileSync(OUT, launch);
console.log("Product Hunt launch kit generated!");
console.log(`Output: ${OUT}`);
console.log("\nNext steps:");
console.log("1. Go to producthunt.com and create a maker account");
console.log("2. Take the 7 screenshots listed above");
console.log("3. Schedule launch for a Tuesday-Thursday");
