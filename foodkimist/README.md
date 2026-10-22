# The Food (Kim)ist — static site

Plain HTML/CSS/JS, no build step. Works on GitHub Pages as-is.

## Pages
| File | What it is |
|---|---|
| `index.html` | Home — tagline, Macaron Store / Blog tiles, mailing-list signup |
| `macarons.html` | Store grid with category filters |
| `product.html?id=…` | Product page (one template, filled from `data.js`) |
| `cart.html` | Cart (saved in the visitor's browser). "Checkout" opens a pre-filled order email |
| `blog.html`, `post.html?slug=…` | Blog list and post template |
| `about.html` | About page |
| `login.html` | Login form (display only) |
| `404.html` | Not-found page |

## Editing content
Almost everything lives in **`assets/js/data.js`**: products, prices, flavors, blog posts, the About text, email and social links. Products and prices there are **placeholders** — swap in the real ones from Squarespace.

Product photos: drop images into `assets/img/` and set `image: "assets/img/your-photo.jpg"` on the product. Without an image, a drawn macaron in the product's `colors` is shown.

## Deploy to GitHub Pages
1. Create a repo (e.g. `foodkimist`) and upload everything in this folder to the root (including the hidden `.nojekyll` file).
2. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`. Save.
3. The site appears at `https://<username>.github.io/<repo>/` in a minute or two.

### Custom domain
1. In Settings → Pages, enter your domain (e.g. `www.thefoodkimist.com`). GitHub adds a `CNAME` file.
2. At your DNS provider (move the domain off Squarespace first if it's registered there):
   - `www` → **CNAME** → `<username>.github.io`
   - Apex domain → **A** records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Tick **Enforce HTTPS** once the certificate is issued.

## Not wired up yet
- **Checkout / payments** — options later: Stripe Payment Links, Square Online checkout links, or Snipcart (adds a real cart to static sites).
- **Mailing list** — the signup form just shows a thank-you. Point it at Mailchimp, Buttondown, or Formspree.
- **Login** — GitHub Pages can't do accounts; this page is placeholder only.

## Preview locally
```
python3 -m http.server
```
then open http://localhost:8000
