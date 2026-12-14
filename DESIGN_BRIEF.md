# Photography and Video Request

**Prepared for:** the design and photography team
**Site:** https://mmeink-worldwide-production.up.railway.app

The website is built and live. Every page works, every route is in place,
and all of the writing is done. What is missing is photography and film.

Rather than leave gaps or borrow pictures from other pages, every slot
that still needs an asset shows a placeholder card with the aspect ratio
and the pixel size printed on it. Open any page listed below and you can
see exactly what is wanted and where it goes.

## The one rule that matters

**Keep the file name and the file extension exactly as listed.** Every path
below is already wired into the site. Drop your file in at the same name
and it appears on the page with no code change at all.

```
Slot:      public/services/printing/gallery/gallery-03.png
Deliver:   gallery-03.png          <- correct
Not:       printer_running.jpg     <- will not appear
```

If a name genuinely has to change, that is fine, it just needs a developer
to update one line, so flag it rather than renaming silently.

## Delivery notes

| | |
| --- | --- |
| Sizes | Use the pixel size given for each slot. It is the size the page actually displays at, so anything larger is wasted weight and anything smaller goes soft. |
| Format | Stills as JPG or PNG, matching the extension in the list. Animated loops as GIF. Film as MP4, H.264. |
| Colour | sRGB. |
| Weight | Aim under 400kB per still. Please do not send camera originals straight from the card. |
| Cropping | Crop to the exact ratio given. The site crops to fill, so anything outside the ratio is cut off and you will not choose where. |
| Faces and logos | Only send frames you have permission to publish, including client logos and recognisable guests. |
| Naming | Lower case, exactly as listed. No spaces, no brackets, no capitals. |

## What is outstanding, in one number

| | Count |
| --- | --- |
| Still photographs required | 59 |
| Animated loops required | 0 |
| Films required | 1 |
| Pages affected | 12 |
| Photographs already supplied and in use | 1215 |

## Priority one, film

There is 1 film outstanding, and it carries real weight because
each one is the first thing a visitor sees on its page.

| Deliver as | Size | Length | Where it plays |
| --- | --- | --- | --- |
| `public/work/project-details/hero/hero-video.mp4` | 1920 x 1080, 16:9 | 20 to 40 seconds, seamless loop | Full screen behind the headline on [Project Detail Template](https://mmeink-worldwide-production.up.railway.app/work/work-details) |

Notes on all of them:

- Silent. They play muted and looping with no controls.
- No burnt in text, titles or lower thirds. Headlines are typeset over the top by the site.
- Keep the centre of frame reasonably calm, because the headline sits there.
- Please also send one still frame from each film at 1920 x 1080, used as the poster while the film loads.
- Under 30MB each if you can. A hero film is the heaviest thing on a page.

**A developer needs one line for each film**, to point the page at the
video instead of the still. Send the file and mention it, it is a two
minute job:

```tsx
// app/work/work-details/page.tsx
<WorkHero posterSrc="/work/project-details/hero/hero-video-poster.png"
          videoSrc="/work/project-details/hero/hero-video.mp4" />
```

## Priority two, animated loops

0 short animated loops sit inside the What We Offer strips on four
service pages. They are the same idea as an animated GIF on a product card:
two to four seconds, seamless, silent, no text.

| Page | Files | Size |
| --- | --- | --- |

The Custom Fabrication page already has six of these and they are the
reference for tone and length:
[Custom Fabrication](https://mmeink-worldwide-production.up.railway.app/services/custom-fabrication).

## Priority three, the pages with no photography of their own

These pages are written, built and live, and every photograph on them is
still a placeholder. They are the most visible gap on the site, so they are
worth shooting first.

| Page | Photographs needed |
| --- | --- |
| [Project Detail Template](https://mmeink-worldwide-production.up.railway.app/work/work-details) | 8 |

## What is already done

These pages already carry real MME photography. Where a count appears in
the second column, that many pictures are in place and stay as they are.

| Page | Photographs in use | Still needed |
| --- | --- | --- |
| [Home](https://mmeink-worldwide-production.up.railway.app/) | 55 | 1 |
| [About Us](https://mmeink-worldwide-production.up.railway.app/about) | 49 | nothing |
| [Sizzle Reel](https://mmeink-worldwide-production.up.railway.app/about/sizzle-reel) | 2 | nothing |
| [Digital Brochure](https://mmeink-worldwide-production.up.railway.app/about/brochure) | 17 | nothing |
| [Our Work](https://mmeink-worldwide-production.up.railway.app/work) | 13 | nothing |
| [Let Us Connect](https://mmeink-worldwide-production.up.railway.app/contact) | 1 | nothing |
| [Services Overview](https://mmeink-worldwide-production.up.railway.app/services) | 26 | nothing |
| [Custom Fabrication](https://mmeink-worldwide-production.up.railway.app/services/custom-fabrication) | 47 | nothing |
| [Printing](https://mmeink-worldwide-production.up.railway.app/services/printing) | 35 | 5 |
| [Audio Visual](https://mmeink-worldwide-production.up.railway.app/services/audio-visual) | 38 | nothing |
| [Lighting](https://mmeink-worldwide-production.up.railway.app/services/lighting) | 26 | 5 |
| [Staging](https://mmeink-worldwide-production.up.railway.app/services/staging) | 22 | 5 |
| [Design and Decor](https://mmeink-worldwide-production.up.railway.app/services/design-decor) | 53 | nothing |
| [Themes](https://mmeink-worldwide-production.up.railway.app/services/themes) | 23 | 5 |
| [Props](https://mmeink-worldwide-production.up.railway.app/services/props) | 20 | 5 |
| [Rentals](https://mmeink-worldwide-production.up.railway.app/services/rentals) | 54 | nothing |
| [Musical Entertainment](https://mmeink-worldwide-production.up.railway.app/services/musical-entertainment) | 61 | 5 |
| [Entertainment](https://mmeink-worldwide-production.up.railway.app/services/entertainment) | 81 | 5 |
| [Specialty Entertainment](https://mmeink-worldwide-production.up.railway.app/services/specialty-entertainment) | 123 | nothing |
| [Logistics](https://mmeink-worldwide-production.up.railway.app/services/logistics) | 20 | 5 |
| [Events Overview](https://mmeink-worldwide-production.up.railway.app/events) | 24 | nothing |
| [Brand Activations](https://mmeink-worldwide-production.up.railway.app/events/brand-activations) | 64 | nothing |
| [Product Launches](https://mmeink-worldwide-production.up.railway.app/events/product-launches) | 38 | nothing |
| [Exhibitions & Trade Shows](https://mmeink-worldwide-production.up.railway.app/events/exhibits-trade-shows) | 47 | nothing |
| [Galas](https://mmeink-worldwide-production.up.railway.app/events/galas) | 46 | nothing |
| [Corporate Events](https://mmeink-worldwide-production.up.railway.app/events/corporate-events) | 40 | nothing |
| [Themed Events](https://mmeink-worldwide-production.up.railway.app/events/themed-events) | 17 | 5 |
| [Seasonal Events](https://mmeink-worldwide-production.up.railway.app/events/seasonal-events) | 15 | 5 |
| [Virtual and Hybrid Events](https://mmeink-worldwide-production.up.railway.app/events/virtual-hybrid-events) | 48 | nothing |

Also complete and needing nothing:

- The logo and the two social icons.
- All 32 client logos on the home page.
- Five of the six team portraits on the About page.
- The four process illustrations on the About page.
- The cover photograph for all twelve client projects on the Our Work page.
- The scrolling Our Event Productions band on the home page, the same band
  on the events page, and the rotating showcase on the services page. All
  three now use real client photography, and each takes a different frame
  from the same shoot so no two pages repeat a picture.
- The hero films on the Services, Events, Our Work and Entertainment pages.
- The background film on the home page hero, which streams from Vimeo.
- The hero film on the Specialty Entertainment page, supplied and in place.

## Everything required, page by page

Each table is one page. The first column is the file to deliver, relative
to `public/`. The last column is the frame we are asking for, taken from
the words already on that page.

### Home

Live page: https://mmeink-worldwide-production.up.railway.app/

Already supplied: 55 photographs. Still needed: 1.

**`public/home/featured-work/`**  Tall card in the featured work stack.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `work-01.png` | 900 x 1200 | 3:4 | Newspaper & Magazines |

### Project Detail Template

Live page: https://mmeink-worldwide-production.up.railway.app/work/work-details

Already supplied: 0 photographs. Still needed: 9.

**`public/work/project-details/slides/`**  Tall slide in the rotating project showcase.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `slide-01.png` | 1200 x 1500 | 4:5 | Conference Setup |
| `slide-02.png` | 1200 x 1500 | 4:5 | Event Production |
| `slide-03.png` | 1200 x 1500 | 4:5 | Stage Design |
| `slide-04.png` | 1200 x 1500 | 4:5 | Event Decor |
| `slide-05.png` | 1200 x 1500 | 4:5 | Gala Setup |

**`public/work/project-details/related/`**  Card in the related projects row.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `project-01.png` | 1200 x 900 | 4:3 | Spotify Brand Experience |
| `project-02.png` | 1200 x 900 | 4:3 | Tech Innovation Summit |
| `project-03.png` | 1200 x 900 | 4:3 | Fashion Week Gala |

**`public/work/project-details/hero/`**  Background film for the hero at the top of the page. Silent, no captions, no burnt in text.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `hero-video-poster.png` | 1920 x 1080 | 16:9 | Page hero video |

### Printing

Live page: https://mmeink-worldwide-production.up.railway.app/services/printing

Already supplied: 40 photographs. Still needed: 5.

**`public/services/printing/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Lighting

Live page: https://mmeink-worldwide-production.up.railway.app/services/lighting

Already supplied: 31 photographs. Still needed: 5.

**`public/services/lighting/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Staging

Live page: https://mmeink-worldwide-production.up.railway.app/services/staging

Already supplied: 27 photographs. Still needed: 5.

**`public/services/staging/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Themes

Live page: https://mmeink-worldwide-production.up.railway.app/services/themes

Already supplied: 28 photographs. Still needed: 5.

**`public/services/themes/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Props

Live page: https://mmeink-worldwide-production.up.railway.app/services/props

Already supplied: 25 photographs. Still needed: 5.

**`public/services/props/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Musical Entertainment

Live page: https://mmeink-worldwide-production.up.railway.app/services/musical-entertainment

Already supplied: 70 photographs. Still needed: 5.

**`public/services/musical-entertainment/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Entertainment

Live page: https://mmeink-worldwide-production.up.railway.app/services/entertainment

Already supplied: 89 photographs. Still needed: 5.

**`public/services/entertainment/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Logistics

Live page: https://mmeink-worldwide-production.up.railway.app/services/logistics

Already supplied: 32 photographs. Still needed: 5.

**`public/services/logistics/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Themed Events

Live page: https://mmeink-worldwide-production.up.railway.app/events/themed-events

Already supplied: 17 photographs. Still needed: 5.

**`public/events/themed-events/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

### Seasonal Events

Live page: https://mmeink-worldwide-production.up.railway.app/events/seasonal-events

Already supplied: 15 photographs. Still needed: 5.

**`public/events/seasonal-events/case-study/`**  Frame in the case study carousel. All frames in this folder should come from the same event.

| File | Size | Ratio | The frame |
| --- | --- | --- | --- |
| `case-study-01.png` | 1600 x 900 | 16:9 | Case study number 01 |
| `case-study-02.png` | 1600 x 900 | 16:9 | Case study number 02 |
| `case-study-03.png` | 1600 x 900 | 16:9 | Case study number 03 |
| `case-study-04.png` | 1600 x 900 | 16:9 | Case study number 04 |
| `case-study-05.png` | 1600 x 900 | 16:9 | Case study number 05 |

## Aspect ratio reference

| Size | Ratio | Files at this size | Used for |
| --- | --- | --- | --- |
| 1600 x 900 | 16:9 | 50 | case study carousel |
| 1200 x 1500 | 4:5 | 5 | project showcase slide |
| 1200 x 900 | 4:3 | 3 | related project card |
| 900 x 1200 | 3:4 | 1 | featured work card |
| 1920 x 1080 | 16:9 | 1 | page hero film |

## Optional extras

Not wired into a slot, so nothing breaks without them, but wanted:

- A portrait of Andrea Palacio for the team row on the About page, 600 x 600, 1:1. Her card currently shows her initials in a styled circle, which is a deliberate fallback and looks fine if you would rather leave it.
- A photograph of the Long Island premises. There is one in use already, so this is only if a better frame exists.
- One strong wide frame of a genuinely impressive MME event. It would do a lot of work across the site, because thirty closing banners are still placeholders and a single great picture could serve several of them.

## Questions

Send anything unclear back with the page link and the file name and we will
answer against the live page.

This document is generated from the site itself, so it stays accurate as
assets arrive. Regenerate it any time with `npm run assets:brief`.
