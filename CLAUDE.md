# Orangutany Guide (guide.orangutany.com) — Claude Code Guidelines

## Project Overview
Static SEO site for mushroom species identification. Next.js static export, deployed to Cloudflare Pages via wrangler. Currently 137 species pages, 27 articles.

## Tech Stack
- **Framework**: Next.js (App Router, static export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deploy**: Cloudflare Pages (`npx wrangler pages deploy out --project-name orangutany-guide`)
- **Data**: TypeScript files in `data/species/`, registered in `data/species/index.ts`

## Git Workflow (MANDATORY — no exceptions)
- **NEVER push directly to main.** Every change — code, config, docs, CLAUDE.md, everything — must go through a PR. Create a branch, commit, push the branch, open a PR, merge. No exceptions, no shortcuts, no "it's just a doc update."
- Batch related changes into one PR

## PR Report (MANDATORY — every PR must include this)
Every PR description must contain a structured report. Format depends on the type of change:

### For bug fixes — Issue/Root Cause/Fix table:
```
| Issue | Root Cause | Fix |
|-------|-----------|-----|
| Short description | Why it happened | What was changed |
```

### For new features — Code Change Summary:
- What the feature does (1-2 sentences)
- Files added/modified and why
- Any new dependencies, env vars, or config changes

### For all PRs — End-to-End Test Results:
```
| # | Test Case | Expected | Result |
|---|-----------|----------|--------|
| 1 | Description | Expected outcome | PASS/FAIL |
```
Include boundary conditions: invalid input, missing fields, special characters, error states.
If a test fails, document the fix and re-test result.

## Key Files
- `data/species/*.ts` — Species data (SpeciesRecord type from `lib/types.ts`)
- `data/species/index.ts` — Species registry (imports + allSpecies array)
- `data/maps/map-manifest.json` — Distribution map validation manifest
- `data/images/card-image-index.json` — Card image selection for grid
- `app/mushrooms/[slug]/page.tsx` — Species page template
- `app/sitemap.ts` — Dynamic sitemap from allSpecies
- `docs/DESIGN_LOCKS.md` — Locked design decisions and quality checklist
- `scripts/curated-repair.py` — Approved map generator

## MANDATORY: After Adding New Species — Regenerate Lookup
After adding or modifying species in the guide database, you MUST regenerate the species lookup used by the main app (orangutany.com) for scan result linking:
```
/Users/varunvaid/amushroom/scripts/regenerate-species-lookup.sh
```
Then commit the updated `species-lookup.json` in the amushroom repo. Also add a story entry for the new species in `mushroom-stories.json` (curated fun fact shown as "Did You Know?" in scan results). Commit both files via PR. Skipping this means new species won't appear as guide links, show look-alike images, or display fun facts in scan results.

### Look-Alike Image Rules (MANDATORY)
- **"Don't Confuse With" images in scan results come ONLY from the look-alike species' own page hero** — never from separate `lookalike-*.jpg` files.
- If the look-alike species has a page in our guide → its hero image shows automatically via `species-lookup.json`.
- If the look-alike species is NOT in our guide → text-only card, no image.
- **When you add a new species page, regenerate `species-lookup.json` immediately** — this makes the new species' hero image appear as a look-alike image on every other species that references it. Old saved scans also pick it up automatically (server re-enriches on load).
- Never create or reference `lookalike-*.jpg` files for scan result use. The regeneration script is the single source of truth.

## MANDATORY: Before Adding a Species
Before creating ANY new species file, check if it already exists:
1. Search `data/species/index.ts` and `data/species/*.ts` for the species name (common and scientific)
2. If it exists, tell the user immediately — do NOT silently rewrite it
3. Confirm with the user whether they want to improve the existing page or meant a different species
4. Common name confusion happens (e.g., "Blushing Bride" = A. novinupta, NOT "The Blusher" = A. rubescens) — always verify the exact species before starting work

## MANDATORY: Agent Prompts Must Include Critical Rules
When spawning sub-agents (research, image download, etc.), they do NOT read CLAUDE.md automatically. You MUST include these rules directly in the agent prompt:
1. **Verify EVERY iNaturalist taxon ID via API**: `https://api.inaturalist.org/v1/taxa?q=NAME&rank=species` — AI-generated IDs are wrong >80% of the time. Never guess.
2. **Look-alike `image` field must be FILENAME ONLY** (e.g., `"lookalike-species-name.jpg"`), never a full path.
3. **Tell the agent which look-alike species already exist in our DB** (provide slugs) so it knows which need external links vs internal slugs.
4. **No illustrations, diagrams, or microscopy images** — only real field photographs.
5. **Verify all Wikipedia/MushroomExpert/external links resolve** — no 404s.
6. **GBIF key must be verified via API**: `https://api.gbif.org/v1/species/match?name=NAME&kingdom=Fungi`

## MANDATORY: Species Page Quality Gate

**Before showing ANY new or modified species page to the user on localhost, you MUST complete every check below. No exceptions. Do not skip checks because "it's probably fine." These rules exist because every single one of these bugs has shipped to production.**

### Images (VIEW every file — size checks are NOT enough)
1. Open and visually inspect every image — confirm it's a real photograph of the correct species
2. Reject: sketches/illustrations (Bresadola, Vittadini, Doerstling), cartoons, icon sheets, book covers, frog feet, flowers, wrong species, microscopy/spore images, phylogenetic tree diagrams, cladograms, scientific charts/graphs, spore prints as sole subject
3. Hero image: must be a real photograph showing the whole mushroom in field or hand — no microscopy, no diagrams, no lab images, no illustrations. Mushroom must be centered and prominent, not tiny in a corner of foliage
4. No duplicates between hero and look-alike images
5. **No near-duplicate photos** — if two images show the same angle, same specimen, or same composition, keep only the better one. Every gallery photo must show something visually distinct (different angle, different specimen, different stage, cross-section, habitat context, usage/dye, etc.)
6. **Reject bad-quality Wikimedia photos** — common problem authors: "Strobilomyces" (often low-quality or overly similar shots). Always preview downloaded images before including. If the photo looks like a slightly different crop of another photo in the gallery, drop it.
7. **Use any resource for best pics** — Wikimedia Commons, iNaturalist (CC-licensed research-grade), Mushroom Observer. Quality over quantity. 4 great photos beats 6 mediocre ones.
8. **Independent agent image review (MANDATORY)** — Before showing the page to the user, launch a separate agent to independently verify every image meets quality standards: real photograph (not illustration), correct species, no near-duplicates, technically meaningful (each photo shows something distinct — different angle, life stage, cross-section, habitat, or use case). The reviewing agent must visually open and inspect each image file. No image passes without this independent check.
9. No scientific figure labels (A, B, C, D) burned into photos
10. If look-alike species exists in DB, verify its hero auto-loads correctly. If not in DB, a distinct downloaded photo must exist
11. **Verify look-alike images render on localhost** — After starting the dev server, open the actual page in a browser and confirm look-alike section shows real images (not blank boxes). Restart dev server if images don't load. Never ship a page with broken/missing look-alike images.

### External Links
7. Verify EVERY iNaturalist taxon ID via API: `https://api.inaturalist.org/v1/taxa?q=NAME&rank=species` — AI-generated IDs are wrong >80% of the time
8. Verify all Wikipedia/MushroomExpert links resolve (no 404s)
9. No links to non-fungi organisms (flowers, butterflies, snails)

### Cross-Linking
10. Look-alike slugs only reference species that exist in index.ts
11. Add bidirectional cross-links: if A lists B as look-alike, check if B should list A
12. All slugs resolve via getSpeciesBySlug()
13. **Look-alike `image` field must be FILENAME ONLY** (e.g., `"lookalike-species-name.jpg"`), never a full path. The template prepends `/images/species/{slug}/` automatically. A full path like `"/images/species/slug/file.jpg"` causes a double-path bug and broken images.

### Content
13. No fabricated stories (specific unverifiable people, exact Reddit upvote counts, "viral" claims)
14. No condescending language ("only a beginner would")
15. Correct current taxonomy and naming
16. No overclaimed medicinal properties — "studied for" not "cures"

### Data Completeness
17. 15+ SEO queries including "X vs Y" look-alike comparisons
18. 5 stories with verifiable sources, 5 fun facts
19. Correct edibility category
20. GBIF key verified via API
21. Species in index.ts (import + array entry)

### Distribution Map
22. Map file exists, manifest entry has approved=true and renderingApproved=true
23. Map file > 130KB (131KB = basemap only = no dots)
24. **ALWAYS generate maps using `python3 scripts/curated-repair.py <slug>`** — NEVER write inline Python or use single-tile GBIF calls. The approved script uses 2 tiles at zoom 0 with @2x resolution for correct alignment. Inline map generation has produced misaligned maps with dots in the ocean multiple times.
25. **Visually open and inspect the map image** — verify dots are on land (not ocean), dots match known species range (e.g., European species shouldn't show dots only in South America), and overall distribution looks plausible. If dots appear in water, the map was generated incorrectly — delete it and regenerate with the approved script.

### Build & Render
25. `npm run build` passes
26. Visit the actual localhost URL — page renders
27. All gallery images display
28. "Explore More Species" cards show real photos

## Image Sourcing
- Source: Wikimedia Commons API (`commons.wikimedia.org/w/api.php`)
- Only CC-licensed or Public Domain photos
- Hero minimum 300KB, gallery minimum 60KB
- Always update attribution (author, license, sourceUrl) in the data file when changing images

## Distribution Maps
- Generated via GBIF tile API composite onto basemap — see docs/DESIGN_LOCKS.md for exact method
- NEVER use matplotlib scatter dots
- SRS: EPSG:4326, zoom 0, style orange.marker

## API Key Security (MANDATORY)
- **NEVER store API keys, secrets, or tokens in memory files, CLAUDE.md, or any committed file**
- All secrets live in `/Users/varunvaid/amushroom/.env.production` (gitignored, local only)
- Reference keys by env var name (e.g., `$CLOUDFLARE_API_KEY`), never by value
- When you need a key value, read it from `.env.production` at runtime

## Database Change Rules (MANDATORY)
- **Before ANY destructive DB operation** (DELETE, DROP, UPDATE on production data), save a backup of the affected data to `backups/` as a dated JSON file (e.g., `backups/table_name_2026-03-14.json`)
- Backup file must include: table name, timestamp, reason, row count, and full row data
- Commit the backup file in the same PR that performs the change
- PR description must reference the backup file path (e.g., "Backup: `backups/table_name_2026-03-14.json`")
- Never delete or modify backup files after creation — they are permanent records
- Backups with real user PII (emails, names) must NOT be committed to git — keep them local in `backups/` only. Test data backups can be committed.

## Marketing Automation Rules (MANDATORY)

### Content Matching (CRITICAL — violated March 22 2026, posted 23 wrong answers to Quora)
- **NEVER match content to species using generic keywords** like "mushroom", "fungi", "foraging". These match EVERY species and the first one in the array wins, producing irrelevant answers.
- **Species matching must use ONLY the species' common name or scientific name.** If neither appears in the question, the match is "general".
- **Every generated answer MUST pass audit before posting.** Use `quora-audit.ts` to validate: question-answer relevance, edibility safety, no placeholder text, correct species data.
- **If audit fails, fall back to a general topic-aware answer.** If that also fails, SKIP — never post garbage.
- **General questions get general answers.** Questions about books, safety tips, foraging basics, cooking, or locations must NEVER get a species-specific answer unless the question explicitly names that species.
- **Test content matching with a dry run before any batch.** Check 5-10 sample outputs manually before posting.

### Posting Safety (CRITICAL — spam alert received March 22 2026)
- **Max 5 answers/day on Quora** — we got flagged at 20/day. Hardcoded in quora.ts.
- **Max 25 answers/week** — spread across days, never batch
- **50% of answers include orangutany mention**, 50% pure value — 100% link rate triggers spam
- **10-15 min delay between answers** — 3-7 min was too fast, flagged
- **Every answer must end with "- Varun"** signature
- **Skip unanswered question URLs** (different UI, editor doesn't load) — check for "/unanswered/" in URL
- **Never answer our own questions** — script checks asker name against our accounts
- **After any spam warning**: stop posting for 2-3 days minimum before resuming
- **Select "Forager, orangutany.com" credential** before submitting each answer

### Marketing File Structure
- `scripts/marketing/` — all automation scripts
- `scripts/marketing/quora-audit.ts` — answer validation (MUST be used before posting)
- `public/marketing/post-log.json` — unified tracker for all platforms
- `MARKETING-PLAN.md` — hardcoded priorities and execution order

## Deploy Command
```
source /Users/varunvaid/amushroom/.env.production && CLOUDFLARE_ACCOUNT_ID=e03e2882012ddf881ecf0753cf8a7c92 CLOUDFLARE_API_KEY=$CLOUDFLARE_API_KEY CLOUDFLARE_EMAIL=vvaid365@icloud.com npx wrangler pages deploy out --project-name orangutany-guide
```
