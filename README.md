# School course shops

The online shops for the riding schools Offroad Academies runs. One codebase, deployed once per school:

- `prodirtadventure.offroadacademies.com`, ProDirt Adventure
- `tvs-driftr.offroadacademies.com`, TVS Drift-R School

The `SCHOOL_VALUE` environment variable picks which school a deploy renders. The home page is the course catalogue, with level filters and a price sort. Each course has a product page with its options, schedule and requirements, and a Book button that opens the course's Razorpay payment page.

Each site is branded as the school: its logo, its colour and its favicon. Offroad Academies appears only as "by Offroad Academies" under the logo and in the footer. The type and spacing come from the main site, [offroadacademies.com](https://offroadacademies.com) (the `oraapp` repo), and prices are set on race number plates in the school's colour.

## Run it

```sh
pnpm install
cp .env.example .env   # set SCHOOL_VALUE
pnpm dev               # http://localhost:5173
pnpm typecheck
pnpm build
```

To see another school without editing `.env`, set the variable for one run:

```sh
SCHOOL_VALUE=driftr_pune pnpm dev
```

`SCHOOL_VALUE` is one of `prodirtadventure`, `driftr_pune` or `mototrip_goa`.

## Editing content

Everything a rider reads lives in `app/data`:

- `academies/prodirt.ts`, `academies/driftr.ts`, `academies/mototrip.ts` hold one school each: its brand colour, the intro and short facts under its name at the top of the home page, the course list heading, its photo, about text, address and every course with its prices, session times and Razorpay link.
- `site.ts` holds the company details shared by every academy: phone, email, social links, legal pages, and the gear list most clinics reuse.
- `types.ts` describes the shape. A typo in a field name or a missing price fails `pnpm typecheck`.

A few rules the code depends on:

- A clinic's `slug` is its URL (`/clinics/<slug>`). Changing it breaks links people have shared.
- `legacyId` is the clinic's old URL (`/1`, `/2`). Those links redirect to the slug, so keep the numbers.
- Mark a price group `addOn: true` when it is an extra such as a bike rental. Add-ons never count as the clinic's starting price.
- Session times are 24-hour `"HH:MM"`. The page prints them in 12-hour form and draws the session chart from them.
- The clinic note supports `**bold**` and nothing else.
- Each price line is one purchase option on the course page. Keep them in step with the items on the course's Razorpay page, because riders pick the same option again there.
- `brand.accent` is the school's colour and `brand.onAccent` the text colour that sits on it. Check the pair for contrast.
- `catalog.highlights` takes up to three facts of a few words each. Phones show them side by side in three narrow columns, so a long one wraps to three lines and pushes the courses down.
- The school's `photo` sits beside its name on wide screens and runs as a short strip above it on phones. If the crop cuts off the riders, set its `position`, as ProDirt does.
- A photo that is artwork with text near its edges (such as the membership graphic) can set `contain` so cards show all of it on a flat colour instead of cropping it.

## Adding or replacing photos

Originals live in `assets/photos` and `assets/logos`, outside `public`, so they are never deployed. After adding or replacing one, run:

```sh
node scripts/build-images.mjs
```

It needs ImageMagick 7 (`magick`). It writes WebP files at several widths to `public/images/photos`, a JPEG share card for each photo, resized logos (plus a white copy of each black logo, for the footer) to `public/images/logos`, each school's favicons to `public/favicons`, and `app/data/images.json`, which the page reads to build `srcset` and sizes. Commit the output. Then refer to the photo by its file name, without the extension, in the academy data.

## Where things live

- `app/routes`: the catalogue (home), course pages, legal pages, `sitemap.xml`, `robots.txt` and `favicon.ico`, which sends each school to its own icon. `$.tsx` catches every other path; it redirects old clinic links and returns a 404 for the rest.
- `app/components`: the header and footer, the product card with its price plate, the buy box and the session chart.
- `app/lib`: `academy.server.ts` reads `SCHOOL_VALUE` and is the only way routes get academy data, so the data stays on the server. The rest builds prices, page metadata, JSON-LD and cache headers.
- `app/tailwind.css`: fonts, shared type classes, the price plate, buttons and the motion. The school colour arrives as the `--accent` CSS variable, set in `root.tsx`. Every animation is off for people who ask for reduced motion.

## Deploying

Netlify builds with `npm run build` and serves `build/client`. Pages are server-rendered by a Netlify Function. They tell Netlify's CDN to keep a copy for a day, and each deploy clears the CDN, so a content change is live as soon as the deploy finishes. `netlify.toml` sets long cache lifetimes for fonts and fingerprinted assets, and a week for images.

Set `SCHOOL_VALUE` in each Netlify site's environment variables.
