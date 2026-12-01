# Tina Riginio Website

One-page site for Tina Riginio, Certified Clinical Trichologist at Bella Luna Salon.

Plain static site: no build step, no framework. Open `index.html` in a browser or deploy the folder as is (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

## Files

- `index.html`: the page
- `styles.css`: shared styles, the before and after reveal, and phone layout tweaks
- `script.js`: the hair growth cycle tabs and the before and after hover reveal
- `assets/`: hero image, Tina's portrait, favicon, and `before-after/` (8 pairs, `pN-before.jpg` / `pN-after.jpg`)

## Still to fill in before launch

- Salon address, phone and email in the booking section (`[ADDRESS, CITY]`, `[PHONE]`, `[EMAIL]`)
- Laser session length and model (`[MINUTES]`, `[LASER MODEL]`)
- Salon service menu (`[CONFIRM SALON MENU]`)
- The consultation form is display only. Connect it to a form service (Formspree, Netlify Forms, or a GoHighLevel form) before going live.
- Confirm client permission for every before and after photo.

## When the custom domain is connected
The site address is written in a few places. Replace `https://ustrichology.github.io/TinaRiginioWebsite/` with the new domain (for example `https://www.example.com/`) in:
- `index.html` (canonical, Open Graph and Twitter tags, JSON-LD structured data)
- `privacy.html` (canonical)
- `sitemap.xml`, `robots.txt`, `llms.txt`

Then add a `CNAME` file with the domain and set it under Settings > Pages. `robots.txt` and `llms.txt` only take effect once the site is served from the root of its own domain.
