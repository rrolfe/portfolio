# Rob Rolfe portfolio

A plain static site: every page is an HTML file, there is no build step. Edit a file, commit, and GitHub Pages publishes it, usually within a minute or two.

- Address: **https://www.robrolfeportfolio.com/**. The custom domain is set in Settings > Pages and kept in the `CNAME` file (do not delete it). `https://rrolfe.github.io/portfolio/` forwards there.

## Layout

- `index.html` is the home page (work grid, About, contact).
- `contact/` is the contact page.
- `robrolfeportfolio/<project>/` holds one page per project. These are the same paths the old Squarespace site used, so old links keep working. `crosby-nursery-pyr64/` and `robrolfeportfolio/` are small redirect pages.
- `assets/img/` holds the images. Large ones come as a pair: the full-size file and a `-800w` copy that phones load. Keep both when swapping an image.
- `assets/og/` holds the 1200x630 share images used when a link is pasted into LinkedIn, iMessage, Slack and so on.
- `assets/site.css` and `assets/site.js` hold the styles and the filter, search and image viewer. The pages work without the script.
- The visit counter (GoatCounter) is the first block of `assets/site.js`. It is on, and reports to robrolfe.goatcounter.com. Emptying `SITE_CODE` turns it off and hides the footer note. A link ending in `?v=abc` opens the site normally and is also counted as `link-abc`. To leave out your own visits, open the site once in each browser you use with `#toggle-goatcounter` on the end of the address.
- Resume link alerts are the last block of `assets/site.js`. When someone arrives from a coded link (`?v=abc`), it reports the pages they view and their active time to the Google Apps Script at `ENDPOINT`, which emails Rob. Codes must be 2 to 12 letters or numbers, with no hyphens. The code is remembered in that browser for 30 days. To leave out your own visits, open the site once in each browser you use with `?notrack` on the end of the address (`?track` turns it back on).
- `sitemap.xml`, `robots.txt` and `404.html` are for search engines and missing pages.
- `.nojekyll` tells GitHub to publish the files as they are.

Pages link to each other with relative paths, so the folder works from any address. Only the canonical links, share images, `sitemap.xml` and `robots.txt` spell out the full address (`https://www.robrolfeportfolio.com/`).

## Pointing robrolfeportfolio.com here

1. Done Dec 3 2026: Settings > Pages > Custom domain is `www.robrolfeportfolio.com` (GitHub added the `CNAME` file). This comes before any DNS change.
2. At the domain's DNS (Squarespace Domains > the domain): under Domain Nameservers, use Squarespace nameservers (the domain also listed an older dns1-4.p05.nsone.net set, which keeps the DNS Settings records from going live); then under DNS Settings delete the "Squarespace Defaults" records (the domain has no email records), then add
   - four `A` records, host `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - one `CNAME` record, host `www`, pointing to `rrolfe.github.io`
3. When Pages shows the DNS check passed, tick "Enforce HTTPS" (it can take a while to appear).
4. Once the live site works, cancel the Squarespace website plan. Keep the domain registration itself.

`robrolfeportfolio.com` (without www) then forwards to `www.robrolfeportfolio.com`.

Do not add this custom domain to a repository named `rrolfe.github.io`: GitHub would then apply it to every other project site on the account (Max's Lab and the rest) and move them under this domain.
