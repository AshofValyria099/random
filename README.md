# Ideentrix holiday campaign site

A static, multi-page marketing prototype for the Ideentrix campaign **This Christmas, Build a Website That Shines**, which switches its headlines to **New Year, New Website** in January. It is plain HTML, CSS, and JavaScript. Upload the folder to Hostinger shared hosting and it runs. There is no Node build, no bundler, and no `npm install`.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: parallax village, Santa flight, packages, scratch card, process, campaign film |
| `packages.html` | Package details and premium add-ons |
| `services.html` | Nine services and the “Why Choose Ideentrix?” figures |
| `portfolio.html` | Concept layouts (not client case studies) |
| `about.html` | Who we are and values |
| `contact.html` | Inquiry form and studio details |
| `contact.php` | Form handler. The only server file |

Shared files live in `css/`, `js/`, and `assets/`.

## Deploy to Hostinger

1. In hPanel, open **Files → File Manager** for the site (or connect with FTP).
2. Open `public_html` for the domain. If an old site is there, move it aside first.
3. Upload **the contents** of this folder (the HTML files, `css`, `js`, `assets`, `contact.php`, and `.htaccess`) straight into `public_html`. Do not upload the parent folder as an extra directory, or the site will live at `yourdomain.com/folder/`.
4. Confirm PHP is enabled for the site. It is the default on Hostinger shared hosting.
5. Visit the domain. The home page should load with snow, and the contact form should post to `contact.php`.

`contact.php` does two things with every valid enquiry:

1. **Saves it** as one line of JSON in `ideentrix-enquiries/enquiries-YYYY-MM.jsonl`, in the folder **one level above** the site (on Hostinger, your home folder next to `public_html`, so it can't be opened from a browser). Read it in hPanel File Manager.
2. **Emails it** with PHP `mail()` to `hello@ideentrix.com`. On Hostinger that usually requires a real mailbox on the same domain, and the From address often has to be a mailbox on that domain too. Edit the `$recipient` and `$from` lines at the top of `contact.php` before launch.

The visitor is thanked only if at least one of those worked. If both fail, the form says "That didn't send" and points to hello@ideentrix.com, so no enquiry is silently lost. If the file is opened somewhere PHP does not run, the form does not pretend the message was sent.

You can preview locally with any static server. PHP is only required to exercise the mail handler:

```bash
php -S localhost:8080
```

## Before upload: set the public address

Canonical links, share-image tags and the sitemap need the site's full public address, so they aren't in the pages yet. When the domain is decided, run this once in the folder (it's safe to run again):

```powershell
powershell -ExecutionPolicy Bypass -File .\set-site-url.ps1 -Url https://www.your-domain.com
```

It adds the tags to every page, writes `sitemap.xml`, and adds the Sitemap line to `robots.txt`. `.htaccess` keeps `README.md` and the helper from being downloaded.

## Libraries

Everything is served from this folder. Nothing loads from another site, so the Content-Security-Policy in `.htaccess` can allow this site only.

- **GSAP 3.15.1** and ScrollTrigger (`js/vendor/`), for the sleigh, scroll reveals, the string of lights, and the count-up. GSAP is free for commercial use.
- **Fonts:** Fraunces and Outfit as variable WOFF2 files in `fonts/` (SIL Open Font License; `fonts/OFL-Outfit.txt`).
- The small spinning gift on the home hero is **CSS 3D** (it used to be a Three.js model loaded from a CDN, about 600 KB).

Parallax on the hero uses CSS scroll-driven animations where the browser supports them, and GSAP where it does not. Snow and the scratch-off foil are canvas. Card tilt is CSS 3D. There is no Lottie file; the motion is drawn here.

## Server settings (`.htaccess`)

- Redirects http to https (not for localhost).
- Caches CSS and JS for a week and images and fonts for a month; pages always revalidate. File names aren't versioned, so after changing CSS or JS, returning visitors may see the old file for up to a week.
- Security headers: a strict Content-Security-Policy (this site's files only), HSTS, nosniff, Referrer-Policy, X-Frame-Options and Permissions-Policy. If you add analytics or a chat widget later, add its address to the policy or it will be blocked.

## Motion and accessibility

- A **Pause / Play** control stops snow, the button shimmer, the snowman’s wave, twinkling stars, and the hero ornament.
- `prefers-reduced-motion: reduce` leaves content in its final state (packages open, lights on, numbers shown) and does not run the flight, snow, or confetti.
- The scratch card can be cleared with a pointer or with the **Reveal offer** button.
- Package prices are intentionally absent. The scratch card reveals **a free website preview**, which is a real offer; no discount is shown.

## Content rules

- **Figures are verified facts only.** "Why Choose Ideentrix" on `services.html` shows 19 case studies, 5 platforms, 5 regions and 96% same-day orders for a distribution client (from the approved Ideentrix facts sheet). Don't add client counts, years in business, satisfaction rates, "Most Popular" labels or discounts without a written source and approval.
- **Contact details:** hello@ideentrix.com and Ideentrix Private Limited, Ahmedabad, India. No phone number or US street address until real ones exist.
- **Portfolio** cards are concept layouts, not client work.
- **No exclamation marks** in headings or copy.
- **To do:** if Karan approves a real seasonal promotion, it replaces the scratch-card prize (`index.html`, `.prize-value`).

## Seasons

The season follows fixed **US Eastern** dates: the Christmas look from November 1 to December 25, and **New Year, New Website** from December 26 at 00:00 Eastern onward (the sleigh is hidden then). The page picks the season from the device clock before it paints, then re-checks against the server's clock (the HTTP `Date` header), so a wrong device clock can't show the wrong season. After January 31 the New Year look stays up; replace the campaign before February. (The stylesheet class is still called `is-january`; it now means "New Year season".)

## Artwork

Hero, banner, storefront, village scenes, sleigh, trees, open gift boxes, snowman, scratch-hand, and the laptop still-life are original generated scenes, saved as WebP. Cut-out art uses a transparent background. The Ideentrix logo is the supplied dark-background mark, also saved as WebP. Section backgrounds below the hero are those snowy scenes, with a snow drift between them.
