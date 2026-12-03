# Rob Rolfe portfolio

A plain static site: every page is an HTML file, there is no build step. Edit a file, commit, and GitHub Pages publishes it, usually within a minute or two.

- Final address: **https://www.robrolfeportfolio.com/** (once the custom domain below is switched on)
- Preview address until then: https://rrolfe.github.io/portfolio/

## Layout

- `index.html` is the home page (work grid, About, contact).
- `contact/` is the contact page.
- `robrolfeportfolio/<project>/` holds one page per project. These are the same paths the old Squarespace site used, so old links keep working. `crosby-nursery-pyr64/` and `robrolfeportfolio/` are small redirect pages.
- `assets/img/` holds the images. Large ones come as a pair: the full-size file and a `-800w` copy that phones load. Keep both when swapping an image.
- `assets/og/` holds the 1200x630 share images used when a link is pasted into LinkedIn, iMessage, Slack and so on.
- `assets/site.css` and `assets/site.js` hold the styles and the filter, search and image viewer. The pages work without the script.
- `sitemap.xml`, `robots.txt` and `404.html` are for search engines and missing pages.
- `.nojekyll` tells GitHub to publish the files as they are.

Pages link to each other with relative paths, so the folder works from any address. Only the canonical links, share images, `sitemap.xml` and `robots.txt` spell out the full address (`https://www.robrolfeportfolio.com/`).

## Pointing robrolfeportfolio.com here

1. In this repository: Settings > Pages > Custom domain, enter `www.robrolfeportfolio.com`, Save (GitHub adds a `CNAME` file). Do this before touching DNS.
2. At the domain's DNS (Squarespace Domains > the domain > DNS > DNS Settings): delete the records that point the website at Squarespace (leave email records alone), then add
   - four `A` records, host `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - one `CNAME` record, host `www`, pointing to `rrolfe.github.io`
3. When Pages shows the DNS check passed, tick "Enforce HTTPS" (it can take a while to appear).
4. Once the live site works, cancel the Squarespace website plan. Keep the domain registration itself.

`robrolfeportfolio.com` (without www) then forwards to `www.robrolfeportfolio.com`.

Do not add this custom domain to a repository named `rrolfe.github.io`: GitHub would then apply it to every other project site on the account (Max's Lab and the rest) and move them under this domain.
