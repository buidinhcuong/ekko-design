# export-pptx

Turns a finished Ekko HTML deck into an editable file. `extract.mjs` (the page-side reader of text, shapes and
pictures) is shared by both exporters.

```bash
npm install                                   # once
```

## Claude Slides (default in Claude)

A deck people edit in the Claude slide editor. Full guide: `../../references/claude-slides.md`.

```bash
node export-claude-slides.mjs path/to/index.html -o claude-slides/ [--title "…"] [--slides 1,3-5] [--font Newsreader_60pt-Italic.ttf]
# upload claude-slides/assets/* to the deck, save the answers, then:
node export-claude-slides.mjs --link claude-slides/ uploads.txt
```

A block that mixes Bricolage with the Newsreader italic (or two sizes) stays one text box: the other runs are
`<span data-words style="font-family…">`, which the editor keeps.

## PPTX for Canva, PowerPoint, Google Slides, Keynote

Full guide: `../../references/canva-export.md`.

```bash
node export-pptx.mjs path/to/index.html -o Deck-Canva.pptx [--slides 1,3-5] [--scale 2] [--weight-names] [--mixed-fonts]
```

Canva allows one font per text box. Lines that mix Bricolage and the Newsreader italic are split into one box per font,
each placed where the browser drew it. `--mixed-fonts` turns that off (PowerPoint/Keynote only).
