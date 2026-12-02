# export-pptx

Turns a finished Ekko HTML deck into an editable PPTX for Canva, PowerPoint, Google Slides or Keynote.
Full guide: `../../references/canva-export.md`.

```bash
npm install                                   # once
node export-pptx.mjs path/to/index.html -o Deck-Canva.pptx [--slides 1,3-5] [--scale 2] [--weight-names] [--mixed-fonts]
```

Canva allows one font per text box. Lines that mix Bricolage and the Newsreader italic are split into one box per font,
each placed where the browser drew it. `--mixed-fonts` turns that off (PowerPoint/Keynote only).
