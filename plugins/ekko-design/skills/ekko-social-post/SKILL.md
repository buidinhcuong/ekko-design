---
name: ekko-social-post
description: Design social media posts for Ekko (worker-facing B2C and employer-facing B2B) as exact-size images, with captions. Covers Facebook, Instagram, LinkedIn, TikTok, Zalo OA and YouTube formats and safe zones, layout rules, the K-Wave (one wave can run through a carousel), post archetypes (announcement, tips carousel, testimonial, KPI, partner, event, hiring, Tết/holiday, tutorial) plus 13 layouts rebuilt from the team's references (app launch, bento, editorial hero, photo hero, ribbon window, split story…), Vietnamese and English captions in the Ekko voice, and a headless-Chrome script that exports HTML templates to PNG/PDF. Use it whenever someone asks for an Ekko post, story, carousel, banner, cover image, thumbnail or caption, including Vietnamese requests such as "bài đăng", "post Facebook", "story", "banner", "ảnh bìa", "carousel", "Zalo", "TikTok", "LinkedIn" or "social". Always use it together with ekko-design-system, which holds the tokens, logos, fonts and K-Wave assets.
---

# Ekko Social Post

Ekko is a Vietnamese fintech offering Earned Wage Access ("Make every day, pay"). This skill turns the
brand into social images that look the same across platforms and survive being viewed on a phone.
It builds on **`ekko-design-system`**: read that skill's `SKILL.md` and `references/brand-and-slides.md`
first for tokens, logo rules, the K-Wave and the voice. Never copy token tables into a post spec; use the
token names (`--payday-blue-500`, `--ekko-midnight`, `--lime-500`, `--jade-200`, `--base-black`).

## Step 1: Pin down the brief

Before designing, know (ask if it's not obvious):
1. **Audience:** workers (B2C, warm, "bạn") or employers/HR (B2B, outcomes, data)? This changes tone, platform and proof.
2. **Platform and placement:** feed, story, Reels/TikTok cover, link card, carousel, banner? This sets the canvas and safe zones.
3. **Archetype:** announcement, tips carousel, testimonial, KPI, partner, event, hiring, holiday, tutorial, brand moment,
   or one of the reference layouts: app launch, bento grid, statement + object, editorial hero,
   holiday mosaic (R1–R5); photo hero, wave → icon, ribbon window, statement ribbon, sign-off tile, photo
   poster + QR, inline shapes, split story (R8–R15).
4. **One message** and **one action**. If there are two messages, make two posts or a carousel.
5. **Facts to verify:** numbers, quotes, partner names, dates, fees. Placeholders are marked and never ship.

## Step 2: Load the right reference

| You need… | Read (in `references/`) |
|---|---|
| Canvas size, safe zones, crops, caption cut-offs, export options | `formats.md` |
| Type sizes, margins, backgrounds, logo placement, K-Wave, line text, pills, CTA, archetype recipes, Tết | `layouts-and-archetypes.md` |
| Caption structure, voice, worker vs employer, words to avoid, hashtags, emoji, VI/EN examples | `copywriting.md` |
| A layout from the design team's reference board (other brands' posts in Figma), rebuilt for Ekko | `reference-layouts.md` |

## Step 3: Follow the rules

1. **Start from a template and the right canvas.** Use the files in `assets/templates/` (exact pixel sizes, tokens,
   real logos and K-Wave). Default to **4:5 (1080×1350)** for feeds: it gets the most screen space on Facebook,
   Instagram and LinkedIn mobile. *Why:* starting from scratch drifts off-brand and off-size.
2. **Margin 64; respect the platform UI.** Stories keep text, logo and CTA out of the top 250 and bottom 340;
   Reels and TikTok keep even more clear (see `formats.md`). Only decoration may run into those zones.
   *Why:* likes, captions and reply bars cover anything placed there.
3. **One headline ≥ 72px (default 96/112 Medium) with one Newsreader 60pt Italic emphasis of 1–4 words.**
   Lime emphasis on Payday Blue/Midnight/Black, Payday Blue on White/Jade. Nothing people must read goes below 30px.
   *Why:* a 1080 canvas is seen about 2.7× smaller on a phone; 72px ≈ 27pt there. The serif italic phrase is the
   brand's typographic signature, but it only works when it's rare.
4. **Leave room for Vietnamese.** Display line-height ≥ 1.15×, no ALL-CAPS Vietnamese, write the Vietnamese copy first,
   and check ệ ở ữ ầ are not clipped after rendering. *Why:* stacked diacritics rise above the cap height and
   collide or get cut; Vietnamese runs 15–20% longer than English.
5. **One brand colour + one accent per artboard**, from the pairs in `layouts-and-archetypes.md`
   (Payday Blue + Lime, Midnight + Lime, White + Payday Blue, Jade + Midnight/Payday Blue, photo + white).
   Never Lime/Jade text on white, never white on Jade, never status colours as decoration.
   *Why:* those pairs are below 4.5:1, and compression lowers contrast further.
6. **Pin the palette with `<html data-theme="light">`.** *Why:* `ekko-tokens.css` swaps some primitives in OS dark
   mode; an exported image must not depend on the designer's laptop setting.
7. **Logo:** official SVGs only. Symbol (56–72) top-left as the series marker and/or the wordmark (≥ 160, usually 200)
   bottom-right; in stories the wordmark goes top-left because the avatar already shows the symbol. Colours by background:
   White or Lime on Payday Blue; Lime, Jade or White on Midnight; Payday Blue or Midnight on White/Jade.
   White is the only allowed recolour (`filter: brightness(0) invert(1)` on the `<img>`).
   *Why:* the DS 80pt minimum applies to the phone view, which is ≈ 200px on the canvas.
8. **One K-Wave per artboard**, entering and leaving off the edges, never behind text (tone-on-tone ribbons excepted).
   For carousels and story sequences, run **one continuous wave through all slides** (the guideline's story pattern);
   `carousel-1080x1350.html` shows how. *Why:* the wave is the brand's "flow"; a wave that connects slides makes
   people swipe, and two waves on one artboard read as noise.
9. **One CTA, verb first, where the action really happens** ("Tải app Ekko", "Đăng ký tham dự" + "Chạm vào link").
   *Why:* every extra button or link halves the attention each one gets.
10. **EWA is never a loan.** Never "vay", "khoản vay", "tín dụng", "lãi suất", "loan", "borrow" for Ekko. Say
    "rút phần lương đã làm", "nhận lương theo nhu cầu", "earned wages". No "miễn phí", no speed promises and no
    numbers unless Product/Legal confirmed them. *Why:* it's legally and factually wrong, and it destroys the trust
    the brand is built on.
11. **Festive within the brand.** For Tết and holidays keep Payday Blue/Midnight + Lime + Jade and bring the festival in
    through photos, shapes (lì xì, blossoms) and copy. No red/gold floods. *Why:* a red-gold card looks like every
    bank's; the brand colours and K-Wave are what make it Ekko.
12. **Real people, real numbers.** Testimonials are real quotes with consent; KPIs carry a source; photos are owned or
    licensed. *Why:* social posts are screenshotted and shared out of context.

## Step 4: Build and export

1. Copy the closest template from `assets/templates/` (it links tokens, fonts, logos and K-Wave from the sibling
   `ekko-design-system` skill so it renders inside this repo). Templates with phones use the **3D phone pair** from
   `ekko-app-mockup` (`assets/mockups-3d/`, `references/phones-3d.md`): one pair per post, as the hero. For other
   screens make a pair with its `scripts/compose_3d.py`. Only real app screens, never drawn UI.
   **Reference images from other brands are for structure only:** take the grid, hierarchy and rhythm, never their
   colours, illustrations, copy or ALL-CAPS headlines (`reference-layouts.md` lists what to take and what not).
2. Edit copy and layout. Keep sizes on the social scale in `layouts-and-archetypes.md` and colours as token variables.
3. Render: `python3 scripts/render.py <file.html> <out.png>`. It serves the folder on a throwaway localhost server,
   opens headless Chrome at the exact artboard size, waits for fonts and writes the PNG. Multi-slide files produce
   `out-01.png`, `out-02.png`…; `--pdf` makes a LinkedIn document; `--guides` shows margins and safe zones;
   `--scale 2` doubles the pixels. It needs Python 3.8+ and Chrome/Chromium/Edge/Brave, nothing else.
4. **Look at every PNG** before handing it over (open it, or read it back with your image tool): fonts loaded (Bricolage
   and the thin, high-contrast Newsreader 60pt italic, not a system font), logo correct, nothing clipped, diacritics
   intact, contrast OK, safe zones respected (render once with `--guides`).
5. **Shipping the HTML outside this repo:** copy `ekko-tokens.css` into `tokens/`, the `fonts/` folder next to it,
   plus the logo/K-Wave SVGs and `icons/_sprite.svg` you use, then fix the `href`/`src` paths. Each template
   says this in its header comment.
6. Write the caption with `copywriting.md`: hook (≤ 125 characters), body, one CTA, 3–5 brand hashtags.
   Deliver the PNG(s), the caption, alt text (one plain sentence describing the image), and a list of anything that
   still needs verifying.

Figma: when the user works in Figma, apply the same sizes and rules to frames, use the library's variables, text
styles and logo components, and copy the K-Wave vector from the Brand Guideline page instead of redrawing it.

## Check before you deliver

- [ ] Canvas is the exact platform size; text, logo and CTA inside the margin and the safe zones
- [ ] One headline ≥ 72px with one short Newsreader 60pt italic emphasis; body ≥ 30px; Vietnamese not clipped
- [ ] One dominant brand colour + one accent; every text pair from the allowed list; `data-theme="light"`
- [ ] Official logo in an allowed colour, ≥ 160px wordmark / 56px symbol, clear space kept
- [ ] One K-Wave (or one continuous wave across the series), off the edges, not behind text, not clipped flat
- [ ] One CTA; caption has hook, body, CTA, 3–5 brand hashtags, 0–3 emoji
- [ ] No loan words, no unverified numbers, fees, speeds, quotes or partner names; placeholders removed
- [ ] PNGs inspected after rendering; no `--guides` in the published files

## File map

```
SKILL.md                                   ← you are here
references/
  formats.md                               platform sizes, safe zones, crops, caption cut-offs, export
  layouts-and-archetypes.md                social type scale, margins, colour pairs, logo, K-Wave (continuous
                                           wave, line text), hashtag pills, CTA, 10 archetype recipes, Tết
  reference-layouts.md                     R1–R7: layouts from the Figma reference board (Graphic Design file,
                                           section "Referance"); R8–R15: people, the K-Wave, icons and type
                                           (brand case studies); what to take, what never to take, Ekko build
  copywriting.md                           voice, EWA wording (never "vay"), worker vs employer, captions,
                                           hashtags, emoji, VI/EN examples
assets/templates/                          exact-size HTML, scale-to-fit in a browser, 1:1 when rendered
  square-1080x1080.html                    announcement · Payday Blue + Lime wave
  carousel-1080x1350.html                  3-slide tips carousel · one continuous wave · header + page dots
  story-1080x1920.html                     webinar story · Midnight · safe zones (?guides)
  linkedin-1200x627.html                   B2B KPI · partner lockup · Jade ribbon panel
  square-line-text-1080x1080.html          brand moment · text on a wave path (<textPath>)
  app-launch-1080x1350.html                R1 app launch · 3D phone pair · download band + QR
  bento-1080x1080.html                     R2 bento feature grid · hero tile + 3 tiles + one number
  statement-object-1080x1350.html          R3 statement + one hero object on a Jade pedestal
  editorial-hero-1200x627.html             R4 editorial hero · 3D phone pair cropped by the edges
  holiday-mosaic-1080x1080.html            R5 holiday mosaic · 4×3 brand-colour tiles + greeting band
  photo-hero-1080x1350.html                R8 photo hero · real people, headline on a bottom gradient
  wave-icon-1080x1080.html                 R9 K-Wave line that ends as a big line icon
  ribbon-window-1080x1920.html             R10 story · photo seen through a thick K-Wave mask
  statement-ribbon-1080x1350.html          R11 big honest statement on a tone-on-tone ribbon
  sign-off-1080x1080.html                  R12 brand sign-off tile · Jade and Midnight colourways
  photo-poster-qr-1080x1350.html           R13 photo poster · headline · QR
  inline-shapes-1080x1350.html             R14 headline with brand shapes set between the words
  split-story-1080x1920.html               R15 story · Midnight top with headline, photo bottom
assets/previews/*.jpg                      small previews of the templates as rendered
scripts/
  render.py                                HTML → exact-size PNG / PDF via headless Chrome (no dependencies)
```

Assets used from `ekko-design-system/assets/`: `tokens/ekko-tokens.css`, `fonts/newsreader-60pt/`,
`logos/*.svg`, `k-wave/*.svg`, `k-wave/lines/kwave.js`, `icons/_sprite.svg`. From `ekko-app-mockup/assets/`:
`mockups-3d/*.png`, the 3D phone pairs (R1, R2, R3, R4). Photos (R8, R10, R13, R15)
are Ekko's own, from `ekko-slide/assets/examples/financial-health-deck/assets/photos/`. More real photos (training at
EEVN, 21 shots) are in `ekko-design-system/assets/photos/`; pick from `ekko-design-system/references/photos.md`.
