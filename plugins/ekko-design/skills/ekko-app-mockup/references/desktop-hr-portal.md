# HR portal on a laptop

Ekko has two products on screen: the **employee app** (phones, `real-screens.md`) and the **HR portal**, the web app
that HR, C&B and accounting at a client company use to set limits and plans, watch usage and reconcile payroll.
Show the HR portal on a laptop, never in a phone, and only with its real screens.

## When to use it

- Slides or posts about the employer side: the HR portal, the dashboard, reports, employee lists, company and
  advance-plan setup, reconciliation, integrations, "full flexibility for HR", roll-out for HR teams.
- One laptop per layout. It can share a slide with one phone (portal for HR, app for the worker) when the point is
  "both sides", but the laptop is then the hero and the phone sits in front of its lower corner.
- For a close-up of one figure (a KPI card, the plan bar), crop the portal screen (`desktop/hr-portal/*.png`) into
  a card with 24–40 px corners and `shadow-lg`; never redraw it.

## The screens

From the Ekko UI Figma file *Dashboard_New Identity* (page Design, groups `3261:55037`, `3261:55043`,
`3261:55049`), exported at 1568 px wide.

| File (`assets/desktop/hr-portal/`) | Ready mockup (`assets/desktop/mockups/`) | Shows | Use for | Flags |
|---|---|---|---|---|
| `dashboard.png` | `laptop-hr-portal-dashboard.png` | Tổng quan › Dashboard: user ratio donuts, basic figures (transactions, fees, average advance, locked and inactive staff), advanced alerts | Overview, "what HR sees", usage and adoption | company:ECOTEK (avatar only) |
| `bao-cao-theo-nhan-vien.png` | `laptop-hr-portal-bao-cao-theo-nhan-vien.png` | Báo cáo › Theo nhân viên: search filters, transaction list per employee, Xuất Excel | Reports, reconciliation, payroll deduction, exports | company:ECOTEK (avatar only) |
| `thong-tin-cong-ty.png` | `laptop-hr-portal-thong-tin-cong-ty.png` | Tổng quan › Thông tin công ty: company card, pay-cycle dates, advance plan, limit release schedule (lock period + 25% steps) | Setup, policies, limits and plans per group, "customised to your payroll" | company:ECOTEK (name, logo, address) |
| `browser-bar.png` | — | macOS menu bar (9:41) and the Safari bar at `ekko.vn` | Goes on top of a portal screen inside the laptop | |

**company:ECOTEK**: the design uses the client company Ecotek as sample data. Fine for Ekko's own decks and
internal material; for public or paid work, or a deck for another client, ask first. `thong-tin-cong-ty` shows the
most (name, logo, tax code, address).

## The laptop frame

`assets/frames/laptop-macbook-silver.png`: MacBook Air, silver, 1568 × 951 px, transparent outside and in the
screen. Geometry in Figma units (canvas 3320 × 2012): screen x 335, y 68, 2650 × 1722 (as % of the canvas:
left 10.09, top 3.38, width 79.82, height 85.59). Inside the screen, `browser-bar.png` takes the top 142 units
(8.25 %), the portal page the rest (2650 × 1579), cover-fitted from the top. The notch belongs to the frame, so
the frame goes **on top** of the screen.

```html
<link rel="stylesheet" href="…/ekko-app-mockup/assets/templates/mockup.css">
<div class="laptop shadow" style="--lw:1300px">
  <div class="lscr">
    <img class="bar" src="…/desktop/hr-portal/browser-bar.png" alt="">
    <img class="page" src="…/desktop/hr-portal/dashboard.png" alt="Ekko HR portal dashboard">
  </div>
  <img class="frame" src="…/frames/laptop-macbook-silver.png" alt="">
</div>
```

Or place a ready mockup as one picture (`desktop/mockups/…`); that is what slide tools (Claude Slides, Canva,
PowerPoint, Figma) should get.

## Rules

- Never stretch, recolour or redraw the laptop or a portal screen. Show the laptop straight on (no tilt) or with
  a tilt of at most 8°.
- Width on a 1920 slide: 900–1500 px. At 1568 px the files are sharp up to about 1500 px on screen; for larger or
  print, export again from Figma at 2×.
- Background colours follow the phone rules (`compositions.md`). The portal is light, so it reads best on White,
  Paper, Jade-200 or a light inset card; on Midnight or Payday Blue, keep the laptop large and the card neutral.
- Shadow: the `drop-shadow` on `.laptop.shadow` (or DS `shadow-xl`), never a box-shadow.
