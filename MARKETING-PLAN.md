# Orangutany Marketing Plan — Hardcoded

## Current State (March 22, 2026)

### Active Platforms
1. **Pinterest** — 50+ pins uploaded, linking to guide.orangutany.com/mushrooms/{slug}
2. **Quora** — 5 answers posted, no orangutany links (credibility phase), signed "- Varun"

### Built But Not Started
3. **Facebook** — script ready, needs login + page creation
4. **TikTok** — content bank generated (327 scripts), no video generation yet
5. **Instagram** — @orangutany.ai account exists, Meta API restriction pending

### Planned
6. **Product Hunt** — launch kit generated at public/marketing/producthunt-launch.md
7. **YouTube Shorts** — reuse TikTok content
8. **iNaturalist** — community engagement, no self-promotion

## Execution Order (hardcoded priorities)

### COMPLETED (March 22, 2026)
- [x] Pinterest: ALL 144 pins uploaded (143 species + guide host girl)
- [x] Pinterest: all links point to guide.orangutany.com/mushrooms/{slug} (fixed from broken orangutany.com links)
- [x] Pinterest: profile at ca.pinterest.com/OrangutanyMushrooms, 4 boards
- [x] Quora: account set up, credential "Forager, orangutany.com"
- [x] Quora: 179 questions found in bank
- [x] Quora: ~20 answers posted (some deleted due to bad species matching bug — see Lessons below)
- [x] Content bank generated: 429 Quora answers, 286 FB posts, 327 TikTok scripts
- [x] Marketing dashboard built at /marketingreport (noindex)
- [x] Engagement checker built (scripts/marketing/check-engagement.ts)
- [x] Expert mycologist audit system built (scripts/marketing/quora-expert-audit.ts)
- [x] Product Hunt launch kit generated (public/marketing/producthunt-launch.md)

### QUORA STATUS & RECOVERY (CRITICAL — read before any Quora work)
- **SPAM ALERT received March 22, 2026** — posted too many answers too fast with links
- **Account NOT locked** but flagged. DO NOT post for 2-3 days (cool down until March 25)
- **Root cause**: 20+ answers/day, 100% with orangutany link, 3-7 min delays
- **New safe limits (hardcoded in quora.ts)**:
  - 5 answers/day max
  - 25/week max
  - 10-15 min delays between answers
  - 50% with orangutany link (not 100%)
- **Resume**: March 25, run `npx tsx scripts/marketing/quora.ts answer --batch 5`
- **100 answer target**: ~20 days at 5/day

### QUORA LESSONS LEARNED (March 22 — DO NOT REPEAT)
1. **Species matching bug**: Generic keywords ("mushroom", "fungi") in matching loop caused ALL questions to match first species (Green Elfcup). Posted 23 wrong answers before catching it. FIX: match ONLY on species common/scientific name. Generic questions → "general" match.
2. **No audit = garbage output**: First batch had no validation. Answers about books got Green Elfcup identification guides. FIX: expert audit system now validates relevance, accuracy, uniqueness, safety before every post.
3. **Duplicate answers**: Cleanup script reset `answered` flags, causing re-posts to same questions. FIX: duplicate guard checks post-log before every answer. Never trust JSON flags alone.
4. **Self-answer risk**: Script could answer questions we posted ourselves. FIX: scrapes asker name, skips if it's our account.
5. **Spam detection**: Quora flags accounts posting >15-20 answers/day with links. FIX: 5/day limit, 50% link rate, 10-15 min delays.
6. **Answer uniqueness**: Template answers all looked the same. FIX: rotating openers, topic-aware generation, similarity check against archive (>40% = warning, >60% = blocked).

### NOW (March 23-31)
- [ ] Quora: WAIT until March 25 (spam cooldown)
- [ ] Quora: resume at 5/day with audited pipeline
- [ ] Facebook: login, create Orangutany page, first post
- [ ] Product Hunt: submit launch (pick Tue-Thu)

### WEEK 2 (April 1-7)
- [ ] Quora: continue 5/day (should reach ~40 total)
- [ ] Facebook: 1 post/day to page (deadly species first — most engaging)
- [ ] Pinterest: run engagement check, see what's getting saves/clicks

### WEEK 3-4 (April 8-21)
- [ ] Quora: continue 5/day (should reach 80-100 total)
- [ ] TikTok: generate slideshow videos with ffmpeg, Varun uploads 1/day
- [ ] Facebook: start engaging in mushroom groups (lurk, comment, no links)

### MONTH 2+ (May)
- [ ] Instagram: post from @orangutany.ai once Meta restriction lifts
- [ ] Google Ads: $5-10/day targeting "mushroom identification app"
- [ ] YouTube Shorts: cross-post TikTok content
- [ ] iNaturalist: community engagement (no links, brand awareness only)

## Content Bank (auto-generated from 143 species)
- Quora answers: 429
- Facebook posts: 286
- TikTok scripts: 327
- Pinterest pins: 144

## Rate Limits (safe posting speeds)
| Platform | Daily Max | Weekly Max | Delay Between Posts |
|----------|-----------|------------|---------------------|
| Pinterest | 40 pins | 200 | 90-180s |
| Quora | 15 answers | 40 | 3-7 min |
| Facebook Page | 1 post | 7 | — |
| Facebook Groups | 3 (across all) | 10 | 48h between link posts |
| TikTok | 1 video | 7 | — |

## Engagement Tracking
- All posts logged to: `public/marketing/post-log.json`
- Engagement scraped to: `public/marketing/engagement.json`
- Dashboard page: `guide.orangutany.com/marketingreport` (noindex)
- Check command: `npx tsx scripts/marketing/check-engagement.ts`

## Key Rules
- **Phase 1 (weeks 1-2)**: NO orangutany links on Quora. Pure value. Build credibility.
- **Phase 2 (week 3+)**: Natural mentions only. "I put together a free guide" style.
- **Never spam**: if banned on any platform, stop and reassess
- **All links point to**: guide.orangutany.com/mushrooms/{slug} (NOT orangutany.com)
- **Pin branding**: "orangutany.com" on image (brand awareness)
- **Quora signature**: "- Varun" (personal, not corporate)
- **Facebook voice**: "we/our" (organization voice, per brand guidelines)

## File Structure
```
scripts/marketing/
  lib/anti-spam.ts          — random delays, human-like typing
  lib/cookies.ts            — platform cookie save/load
  lib/tracker.ts            — unified post-log read/write
  generate-content.ts       — content bank from species data
  check-engagement.ts       — scrape interactions from all platforms
  generate-report-data.ts   — dashboard JSON for web page
  dashboard.ts              — terminal dashboard
  quora.ts                  — find questions + post answers
  quora-dashboard.ts        — open answered pages, check stats
  facebook.ts               — page creation + posting
  producthunt-prep.ts       — launch kit generator

scripts/pinterest-upload.ts — pin uploader (also logs to post-log)
scripts/generate-pins.ts    — pin image + CSV generator

public/marketing/
  post-log.json             — all posts across all platforms
  engagement.json           — scraped interaction data
  report-data.json          — dashboard page data
  content-bank.json         — generated content per species
  quora-questions.json      — found questions to answer
  facebook-state.json       — FB page creation state
  producthunt-launch.md     — PH launch kit

app/marketingreport/page.tsx — web dashboard (noindex)
```
