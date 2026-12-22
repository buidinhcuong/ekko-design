# Deck 02: Financial Health Package in the editorial grid (27 slides)

The same deck as **Deck 01** (`../financial-health-deck/`): the same copy, numbers, photos, logos, app screens,
HR portal laptop and mascots. Only the layout changes. Deck 02 uses the **editorial grid**: thick rules split
each slide into cells, photos fill their cell edge to edge, one huge display word anchors the slide, and points are
numbered `01.` `02.`. Spec and the 14 layouts E01–E14: `../../../references/editorial-grid.md`.
CSS: `../../templates/editorial-grid.css` (loaded after `slide-layouts.css`).

![Overview of all 27 slides](previews/overview.jpg)

- **Claude Slides (editable):** https://claude.ai/artifact/GSsgV9swMN9ZzcdabdztAB (private to its owner; share it
  from claude.ai). Deck 01's Claude Slides deck: https://claude.ai/artifact/LCL6j5KQhSsL2RU65KL1Bj
- **Pictures are not copied.** Every `@/…` path in `src/` points at Deck 01's `assets/` folder, so keep the two
  folders side by side. When you copy Deck 02 into a project, copy the pictures it uses from Deck 01 too.

## Open, edit, rebuild

- **View:** from the `skills/` folder run `python3 -m http.server`, then open
  `/ekko-slide/assets/examples/financial-health-deck-02/index.html`. ← → to page, P to print, `#12` jumps to slide 12.
- **Edit:** `src/slides-1.html` (1–9), `src/slides-2.html` (10–18), `src/slides-3.html` (19–27).
  `{{H|Section · Topic|07}}` writes the header band; `"@/` is Deck 01's assets folder.
- **Rebuild:** `python3 src/build.py` writes `index.html`. It inlines `slide-layouts.css`, `editorial-grid.css`
  and Deck 01's `src/deck.css` (logo walls, `.frac`, `.legend`), so fixes in either deck's CSS show up here.
- **Previews:** `previews/slide-NN.jpg` (1920 × 1080) and `previews/overview.jpg`, rendered with headless Chrome.

## Slide map

| # | Slide | Layout | What it shows / technique |
|---|---|---|---|
| 1 | Cover | E14 | Payday Blue band with the 3D phone pair (home + salary advance success); *Financial Health Package* at 150 px across the slide |
| 2 | Vision | E01 | SDG logos, two photo cells, a statement and the display word *Vision* |
| 3 | Recognition | E09 | Media logos and quotes top-left, a press quote top-right, clients/awards/investors bottom-right, *Trusted.* |
| 4 | UNICEF case | E10 | Text column with the UNICEF logo; the publication fills the right cell |
| 5 | Clients | E12 | Heading band, then five ruled rows of client logos by industry |
| 6 | Benefits for your company | E03 | Tall photo column, a fact with a tag, title and 4 numbered points |
| 7 | Back office | E11 | One-line title, a centred photo on the rule, 3 numbered points |
| 8 | ILO report | E02 | Report image cell, side title with QR code, 4 points, ILO logo cell |
| 9 | Section 01 | E04 · on-blue | Three bands, *Earned wage access* across the middle, two photos |
| 10 | How EWA works | E05 | Title column; 4 steps rising across the big cell in Payday Blue tints |
| 11 | First login flow | E12 | Heading band, 5 real phones in a White band, captions in the footer |
| 12 | Salary advance flow | E14 | 5 phones on a tint band, centred title *Salary advance in just 15 seconds* |
| 13 | How limits are calculated | E08 | Phone in a White column with the **mascot** (budgeting), stacked-word heading, formula cell, points |
| 14 | HR portal | E09 | HR portal laptop in a White cell, features in a Midnight cell, *HR portal* display word |
| 15 | Integrations | E06 | Partner logos, *7–14 days* in a blue cell, photo strip on the right |
| 16 | One platform | E13 | Blue- vs white-collar comparison table in a White cell, stacked-word heading, feature list |
| 17 | Pricing | E07 | Photo and title on the left, *Ekko SaaS* and *Ekko Base* stacked on the right |
| 18 | Section 02 | E04 · on-blue | *Financial education* |
| 19 | Online courses | E05 | Two phones in a White cell (Ekko Lover: home and lesson path), **mascot** (reading) beside the title, course points |
| 20 | Workshops | E02 | Workshop photo, *90’* figure, points, client logo cell |
| 21 | Section 03 | E04 · on-blue | *HR digital transformation* |
| 22 | HR tools | E10 | Title column with a ruled list of tools; the 3D phone pair (meal ordering + notice) in the big cell |
| 23 | Roll-out | E12 | Heading band, three photo columns with stage checklists |
| 24 | Security | E01 | Two photo cells, *Security & data protection*, three facts |
| 25 | Together | E14 | Full-width office photo, closing quote centred below |
| 26 | Clientele breakdown | E09 | Two donuts and KPIs in White cells, *Clientele* display word |
| 27 | Closing + contact | E10 | Title, contacts and the **mascot** (peace wink); onboarding photo fills the right |

## What differs from the template the layouts came from

- Fonts are Bricolage Grotesque with one Newsreader 60pt italic phrase, not the template's typeface.
- Colours are Ekko's: `grey-100` background, Midnight rules and text, Payday Blue accent; section openers on Payday
  Blue with Lime emphasis. Three brand colours per slide at most.
- Headings the template rotates 90° are stacked words in a narrow column (slides 13 and 16), because rotated text
  doesn't survive the Claude Slides and Canva exports as editable text.
