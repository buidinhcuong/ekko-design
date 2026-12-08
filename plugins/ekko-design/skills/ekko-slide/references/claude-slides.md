# Claude Slides: an editable deck in the Claude slide editor

When the deck is made **in Claude** (Claude Code, the Claude desktop app or claude.ai) and the artifact tools are
there (`create_from_type`, `upload_asset`, `publish_files`), the default deliverable is a **Claude Slides deck**.
People open it at its claude.ai link and edit it directly in the Claude slide editor: they click any text and type,
change fonts, sizes and colours, and move, swap or delete pictures and shapes. Don't ask first; build it, then give
the link. The HTML deck stays the source; the Claude Slides deck is made from it.

Outside Claude, or without the artifact tools, deliver the HTML deck as before. In both cases Step 6 (the editable
PPTX for Canva) is still offered.

## Pipeline

1. **Build and check the HTML deck** (SKILL.md Steps 3–5). Every slide is a `<section class="slide">` at 1920×1080.
2. **Convert** with the script in `scripts/export-pptx/` (copy the folder into the working folder first if the skill
   folder is read-only, as for the PPTX):

   ```bash
   cd .ekko-export-pptx && npm install          # once
   node export-claude-slides.mjs ../deck/index.html -o ../claude-slides/ --title "Deck title"
   ```

   It writes `claude-slides/project/` (`deck.json`, `deck.css`, `slides/s01.html`…), every picture and the
   Newsreader 60pt font into `claude-slides/assets/`, and `assets.json`. Picture paths are marks (`@@asset:…@@`)
   until step 4. When the script was copied out of the skill, pass
   `--font <ekko-design-system>/assets/fonts/newsreader-60pt/Newsreader_60pt-Italic.ttf`.
3. **Create the deck and upload the files.** Call `guide` with intent `slides` to get the Slides type, create the
   deck with `create_from_type`, then upload every file in `assets/` to it with `upload_asset` (10 files a call).
   Save every answer (they hold `sha256` and `/_blob/<id>`) in one text file, e.g. `uploads.txt`.
4. **Link:** `node export-claude-slides.mjs --link ../claude-slides/ uploads.txt`. It swaps each mark for its blob
   url and stops if any file has no upload.
5. **Publish** `claude-slides/project/` with `publish_files`, mode `patch`, base version from the create step:
   `project/deck.json`, `project/deck.css` and every `project/slides/sNN.html`.
6. **Open the link and check** a few slides: text, mixed-font headings, pictures. Give the user the link, then make
   the Canva offer (Step 6).

## What the converter writes (editor rules)

These rules came from testing the Financial Health example deck in the editor. Keep them if you change the script.

- **Everything sits straight on the `<section>`**, absolutely positioned. Never wrap elements in a full-slide
  `<div>`: the editor can't select a `<div>`, so a covering wrapper blocks clicks on everything below it.
- **Panels, cards, pills, rules and hairlines** are `<x-shape kind="rect|rounded">`, so they can be selected,
  moved and recoloured.
- **Photos, phones, logos, icons, charts and K-Wave lines** are pictures (`<img>`, 2× screenshots: opaque ones JPEG,
  large transparent ones WebP, the rest PNG). Each can be moved or replaced. An SVG that draws past its own box
  (a K-Wave curling above its `top`) is captured to what it draws, clipped only by the slide edge, so it is not cut.
- **One text box per block of text.** Line breaks are frozen with `<br>` and `white-space:nowrap`, so lines break
  where the HTML deck broke them. Boxes get 6% spare width (never past the slide's edge).
- **Two fonts or two sizes in a block stay in ONE text box.** A title, heading, quote or paragraph that mixes
  Bricolage with the Newsreader italic (*Seamless integration with* ***leading HR systems***), or a bold lead-in with
  a smaller description, is a single `<p>`. The box takes the look that covers the most characters; every other run
  is a `data-words` span, the editor's own markup for type set on some words:

  ```html
  <p style="…;font-family:'Bricolage Grotesque';font-size:96px;font-weight:500;line-height:97.9px;letter-spacing:-2.4px">
    Seamless integration with <span style="color:#3E58F1"><span data-words style="font-family:'Newsreader 60pt';
    font-size:96px;font-weight:400;font-style:normal;letter-spacing:0px">leading HR systems</span></span></p>
  ```

  Never split such a line into one box per font for Claude Slides. (That split is only for Canva, which allows one
  font per box; see `canva-export.md`.) A `data-words` span may set only font-family, font-size, font-weight,
  font-style, line-height, letter-spacing and text-transform; colour goes on a plain `<span style="color:…">` around
  it, and bold, italic and underline on `<b>`, `<i>`, `<u>`.
- **Newsreader 60pt** is uploaded as the deck's own font face (`faces["newsreader-60pt"]`, family
  `Newsreader 60pt`). The file is already italic, so its runs are written with `font-style:normal` and weight 400;
  `italic` would slant it a second time. Bricolage Grotesque comes from Google Fonts (opsz 12–96, weight 300–700).
- **Limits:** at most 200 elements a slide (the editor holds a slide read-only past that; the script warns), and
  never more than 24 positioned children inside one `<div>`.

## Changing a deck that is already published

- People edit the deck in the editor. **Read a slide before you rewrite it** (`list_files`, `read_file`) and keep
  their edits; don't republish the whole converter output over a deck someone has worked on.
- For a small change use `edit_version` with `path: "project/slides/sNN.html"`; for many files use `publish_files`
  (mode `patch`) with the current version.
- If publishing fails with a conflict while the deck is open in a browser tab (the editor saves as you look), ask
  the user to close the tab, then publish again with the new base version.
