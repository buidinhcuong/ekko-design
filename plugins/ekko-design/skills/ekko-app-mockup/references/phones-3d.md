# 3D phone pair: covers and hero pictures

Two photoreal pictures of a pair of phones in 3D (titanium body, Dynamic Island, transparent background), chosen by
the Ekko design team in Dec 2026. Use them where a flat phone in an Ekko frame would look too plain: **deck covers**,
a big product moment on a slide, a landing or social hero. Everywhere else (product slides with several screens,
step-by-step flows, store screenshots, the composer) keep the flat Ekko frames (`compositions.md`).

The screens inside are still **real screens only** (`real-screens.md`), with the Figma *Status Bar/Pro* on top. The
script puts them in; nobody draws them.

## The two pictures

| Frame | File (`assets/frames/3d/`) | Size | Hero (in front) | Behind | What gets hidden |
|---|---|---|---|---|---|
| `fan` | `phones-fan.webp` | 1716 × 2000 | **right** phone, leaning right | left phone, leaning left | the lower-right part of the left screen, from about halfway down its right edge |
| `lean` | `phones-lean.webp` | 1781 × 2000 | **left** phone | right phone, both leaning right | the left ~10% of the right screen, from the top third down |

Pick the screens so the hidden part holds nothing important: on `fan`, a home screen behind (its tab bar may be
covered); on `lean`, a screen whose content is right-aligned or centred behind (a confirmation with values on the
right), never one with left-aligned text you need to read.

`phones-3d.json` holds each screen's four corners (top-left, top-right, bottom-right, bottom-left, in px), measured
from the bezel; where an edge is hidden behind the other phone, it takes the opposite edge's direction. After
replacing a picture, run `python3 scripts/compose_3d.py --measure` and check a composite.

## Ready-made (`assets/mockups-3d/`, transparent PNG)

| File | Left | Right | Use for |
|---|---|---|---|
| `phones-fan-home-ung-luong-thanh-cong.png` | Home, limit 3.000.000đ (`home/home-49--1-102625`) | Ứng lương thành công (`ung-luong-co-phi/ung-luong--2-302313`) | **Deck cover**, "salary advance in seconds" |
| `phones-fan-dat-do-an-thong-bao.png` | Home with Đặt đồ ăn (`home/home-50--1-102667`) | Company notice (`thong-bao/history--1-183883`) | HR tools: internal communication, meal ordering |
| `phones-lean-yeu-cau-xac-nhan.png` | Yêu cầu ứng lương, 1.000.000đ (`ung-luong-co-phi/ung-luong--2-302287`) | Xác nhận yêu cầu (`ung-luong-co-phi/ung-luong--2-302302`) | How an advance works, request and confirm |
| `phones-fan-home-thanh-toan.png` | Home with Thanh toán (`thanh-toan/home-52--2-298661`) | Bill payment hub (`thanh-toan/thanh-toan--2-297793`) | Bill payment launch |
| `phones-lean-tien-dien-thanh-cong.png` | Tiền điện, xác nhận (`thanh-toan/thanh-toan--2-298143`) | Thanh toán thành công (`thanh-toan/thanh-toan--2-298449`) | Pay electricity before payday |
| `phones-fan-phieu-luong.png` | Payslips by month (`phieu-luong/history--1-217019`) | Payslip detail (`phieu-luong/history--1-217037`) | Payslip on the phone |

The example decks use the first one on the cover and the second on slide 22 (`ekko-slide/assets/examples/`). The
social templates with phones (`ekko-social-post`: app launch, bento, statement + object, editorial hero) use the others.

## Make a new pair

```bash
python3 scripts/compose_3d.py fan  --left home/home-49--1-102625 --right ung-luong-co-phi/ung-luong--2-302313 -o cover.png
python3 scripts/compose_3d.py lean --left ung-luong-co-phi/ung-luong--2-302287 --right ung-luong-co-phi/ung-luong--2-302302 \
        --money-left '{"fee":"10.000đ","net":"990.000đ"}' -o pair.png     # the fee is the only allowed change
python3 scripts/compose_3d.py fan --left home/home-49--1-102625 --right-shot shot.png -o out.png   # a user's screenshot
```

Needs Python 3 with `numpy` and `opencv-python`, and Chrome (it calls `render.py`). Each screen is rendered flat at
402 × 874 pt, 3×, through `real-screen.js` (status bar, `data-money`), the status bar's drawn island is painted out
(the phone has its own), then the screen is warped into the phone with a perspective transform, kept under the
phone in front and the island, and given the photo's soft screen shading. Output: a transparent PNG at the frame's
size (`--width` to resize).

## Using it

- **Social posts:** the same picture, one pair per post as the hero. It may run under a band or be cropped by the
  canvas or a tile edge, as long as the top of each screen (status bar, title) and what the post talks about stay visible.
- **Slides:** place the PNG as one picture (`<img>`, `height` set, `width:auto`). It is already transparent: no card
  needed on a brand background (Midnight, Payday Blue) or a neutral one; on a light inset card, centre it and leave
  room. On a cover it may bleed off the bottom or a band's edge. Claude Slides, Canva and PowerPoint get it as one
  movable picture.
- **One pair per layout**, and it is the hero: no other phones on the same slide or post. The K-Wave can run behind it
  (one per layout, as usual).
- **Size:** 700–1100 px tall on a 1920 × 1080 slide; the files are sharp up to about 2000 px tall.
- **Don't** recolour, crop through a phone in the middle, mirror, rotate further, or add a drawn shadow (the picture
  has its own light). Don't put the HR portal in these phones.
- **Not for App Store / Google Play screenshots:** store sets keep the flat Ekko frames.
- **Licence:** the pictures came from the Ekko team. Before paid ads or reselling a template, check where they came
  from and that the licence allows it.
