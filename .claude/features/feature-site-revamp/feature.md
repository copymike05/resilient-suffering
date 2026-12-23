# Site Revamp

## Brief

_Drafted by Claude from our 2026-12-22 conversation. Mike: review it, and correct or add anything._

### What we're building

Redesign the whole Resilient Suffering site to match the client-approved mockups (`reference/mockups-approved-2026-12-22.pdf`):

- **Home** (`index.html`): revamped. Banner with the italic headline; book promo card with the cover, two buttons and a short pitch; "Why I wrote this book" with a photo and a "Read my story →" link; "Inside the book" on a lighter full-width band; "Meet the author" with a portrait and an About button; "You are not alone" email signup on a dark band.
- **About** (`about.html`): revamped. Family banner; bio with portrait; "My story" with a photo (text to come from Tim); credentials card; small "Get the book" promo.
- **The Book** (`book.html`, new): no banner. Large cover, title and subtitle, "by Tim (Last name)", description, price box with an "Order now" button linking to IngramSpark and a note about secure checkout; "Who this book is for" and "How it's written" columns; "What readers are saying" with three endorsement cards.
- **Contact** (`contact.html`, new): sunrise banner; "Send a message" form (name, email, topic dropdown, message); "Invite Tim to speak" and "Other ways to connect" cards.
- **Shared on every page:** the new header (four links: Home | About me | The Book | Contact, with the current page underlined) and a new footer (logo, links, "© 2026 Resilient Suffering · (Contact email)").

### Decisions already made

- **Fonts:** Google Fonts, following the designer's spec in `.claude/context/reference/design-typography.md` (DM Serif Display, Cormorant Garamond italic, Lora, Montserrat). Sizes in rem, with large headings scaled down on phones.
- **Mobile menu:** hamburger below the width where the four links fit. Accessible toggle; links stay visible if JavaScript fails. The open-menu design isn't in the mockup: simple dropdown in the header brown unless the designer says otherwise.
- **Placeholders:** missing content shows in parentheses, e.g. "(Price)", "(Release date)", "(Contact email)", "(Speaking topics)", "(Social media links)", endorsements, "My story", the book cover and the IngramSpark link. Each also gets a `<!-- PLACEHOLDER -->` comment so a single search finds them all before launch. Tim will likely write his own copy.
- **Forms (contact + email signup):** built to look like the mockup but not sending anything yet. Mike is discussing the service with the client. They must be connected or hidden before going live.
- **Photos:** some are duplicated across pages for now (sunrise on Home + Contact, Tim's hospital photo on Home + About, portrait on Home + About). The client is sending new ones soon; swapping each should be a one-line change.
- **Header/footer:** copied into each page (four pages, no build step). Changing the menu means editing four files.
- **CSS approach:** shared base classes with `--modifier` variants (`.btn` / `.btn--outline`, `.card`, `.label`, book promo in three sizes, section background bands), extending the existing `.banner` and the color variables in `global.css`.
- **Build in phases:** shared parts → Home → About → The Book → Contact, checking each page in the browser before moving on.

### Open / to confirm

- (Mike: anything from the client or designer not covered here)
- Contact form topic dropdown options: the mockup only shows "A note about the book". Suggest: a note about the book / speaking invitation / other.
- Book page price box: one format (hardcover) only, or will there be ebook/audiobook later?
- **IngramSpark link (not available yet):** used by Book "Order now" and Home "Order the hardcover". Until it exists, both go to `#` with a `<!-- PLACEHOLDER: IngramSpark URL -->` comment. **Decided (Mike): opens in a new tab** (`target="_blank" rel="noopener"`). Home "More about the book" and About "Get the book" go to `book.html`.


---

## Scoping Questions

Generated: 2026-12-22
Chosen approach: **C — shared header/footer injected by JavaScript**, following the josephmullerfiction.com `includes.js` pattern (markup kept as template strings in one file, injected into placeholder divs, script at the end of `<body>`). This replaces the earlier "copy into each page" plan. Chosen by Mike: the site will likely grow, and one source for the header/footer prevents pages drifting apart. A brief flash on load is acceptable. Alternatives considered: copying into each page (A, drift risk), Jekyll (B1), Eleventy (B2, needs deploy setup in the client repo).

### Q1: What options should the Contact form's "What is this about?" dropdown have?

The mockup only shows "A note about the book". These are what the page's intro text mentions.

- [ ] a) A note about the book / Speaking invitation / Other question
- [x ] b) Something else (write in notes)

**Notes:**  
We should probably have a couple options here. I think the first one would be questions about the book. Second one would be speaking engagements. Third choice would be other. I want to discuss this with him. At a later time.


### Q2: Which book formats should The Book page plan for?

The mockup shows one price box (Hardcover). If ebook/audiobook are coming, I'd build the box so a second or third option can be added without redesigning.

- [ ] a) Hardcover only for now, but build so more formats can be added easily (recommended)
- [ ] b) Hardcover only, and keep it simple
- [x ] c) Hardcover + others now (list them in notes)

**Notes:**  
At some point, there might be a downloadable pdf incorporated into the site. Not a feature we need to add today but something to keep in mind as it'll probably be part of a later iteration.


### Q3: Banner heights — the mockup's Contact banner is shorter than Home and About. Which should we follow?

You recently made all banners the same height for consistency. In the mockup, the Contact banner is about half the height of Home's.

- [ x] a) Keep every banner the same height (consistent, matches your recent cleanup)
- [ ] b) Two sizes: tall for Home/About, short for Contact (matches the mockup — a `.banner--short` modifier)

**Notes:**  
I'll discuss with client but I think having the banners be the same size makes sense.


### Q4: How should the mobile hamburger menu look when opened?

Not shown in the mockup.

- [x ] a) Dropdown panel under the header in the header's dark brown, links stacked (recommended — simple)
- [ ] b) Full-screen overlay
- [ ] c) Ask the designer

**Notes:**  


### Q5: Should the "You are not alone" email signup appear only on Home, or on every page?

The mockup shows it only on Home. Putting it on every page (e.g. above the footer, as part of the shared footer) gets more signups but repeats it on Contact, which already has a form.

- [x ] a) Home only, as in the mockup (recommended)
- [ ] b) Every page, built into the shared footer area
- [ ] c) Every page except Contact

**Notes:**  
Would be excessive to have it on every page


### Q6: Which social media platforms will Tim have?

Affects the "Other ways to connect" card (and the footer, if wanted). Until known, a "(Social media links)" placeholder.

- [x ] a) Needs client clarification — use the placeholder for now
- [ ] b) I know them (list in notes)

**Notes:** 
Not sure what social media he plans to use. At first, it'll mostly be word of mouth. I suspect that will change over time.


---

### Recommendations

- **Shared header/footer script** (`scripts/includes.js`): same structure as josephmullerfiction.com, with these changes for this site:
  - Relative links (`./index.html`, `./about.html`…), because the live site sits under `/resilient-suffering/`, where `/` would 404. Keep `./index.html` for Home until the custom-domain project (see memory note).
  - Current-page detection works under the subpath and on a future domain.
  - Wrapped in a block so nothing leaks into the global scope.
  - Auto copyright year.
  - The hamburger toggle lives in the same file.
  - The existing `scripts/script.js` currently only logs a test message; replace its contents rather than adding a second file. Confirm before removing anything.
- **No-JS fallback:** if JavaScript fails, there is no header or footer (same trade-off as the Joseph Muller site). Accepted, since every modern browser runs JS.
- **Avoid layout jump:** reserve the header's height in CSS so the page doesn't shift when the header appears. This keeps the flash to a quick fade-in rather than content jumping down.
- **Shared components** (base + `--modifier`):
  - `.btn` / `.btn--outline`
  - `.card` (lighter rounded box)
  - `.label` (small caps eyebrow)
  - `.sparkle-divider` (✦ ✦ ✦)
  - `.section` / `.section--light` / `.section--dark` for the background bands (reusing the existing gradient-edge wrapper)
  - `.book-promo` in three sizes (Home card, About strip, Book page hero)
  - existing `.banner` reused for Contact
- **Placeholders** in parentheses + `<!-- PLACEHOLDER -->` comments (already decided). The IngramSpark buttons are pre-set to open in a new tab.
- **Forms:** built without a submit target. Pressing "Send" or "Sign up" should not silently do nothing on a live site. Until connected, keep the forms off the client's live repo.
- **Images:** set width/height on every image so pages don't shift while loading, and give each a descriptive alt text.
- **Risk — "Read my story →" link** goes to `about.html#my-story`. While "My story" is a placeholder, that link leads to placeholder text. Fine for review; revisit before launch.

## Extended Brief

Generated: 2026-12-22 (confirmed by Mike for this iteration)

### Chosen Approach

Plain HTML/CSS pages, with one shared `includes.js` that injects the header, footer and hamburger menu into every page. It follows the josephmullerfiction.com pattern, so the site can grow without pages drifting apart.

### Requirements

- Four pages matching the approved mockups (`reference/mockups-approved-2026-12-22.pdf`):
  - **Home** (`index.html`, revamped): banner with the italic headline; book promo card (cover, label, title, subtitle, pitch, "Order the hardcover" + "More about the book" buttons); "Why I wrote this book" with photo and "Read my story →" link; "Inside the book" on a lighter full-width band with the ✦✦✦ divider; "Meet the author" with portrait, label and "About me" button; "You are not alone" email signup on a dark band.
  - **About** (`about.html`, revamped): family banner; bio with portrait; "My story" section (`id="my-story"`) with photo and placeholder text; credentials card; small book promo with a "Get the book" button.
  - **The Book** (`book.html`, new): no banner. Large cover; label, title, subtitle, "by Tim (Last name)", description; purchase box (Hardcover, (Price), "Order now") with the IngramSpark checkout note; "Who this book is for" + "How it's written" columns on a lighter band; "What readers are saying" with three endorsement cards.
  - **Contact** (`contact.html`, new): sunrise banner; "Send a message" intro + form card (Name, Email, "What is this about?" dropdown, Message, "Send message" button); "Invite Tim to speak" and "Other ways to connect" cards.
- **Shared header:** logo + four links (Home | About me | The Book | Contact) with dividers; current page underlined via `aria-current="page"`; hamburger menu on small screens.
- **Shared footer:** logo, the four links, "© (current year) Resilient Suffering · (Contact email)".
- **Typography:** Google Fonts per `.claude/context/reference/design-typography.md`. Sizes converted to rem; large headings scale down on phones.
- **Shared components** (base class + `--modifier`):
  - `.btn` / `.btn--outline`
  - `.card`
  - `.label`
  - `.sparkle-divider`
  - section background bands (`.section`, `--light`, `--dark`), reusing the existing gradient-edge style
  - `.book-promo` in three sizes
  - the existing `.banner`

### Where It Lives

- Pages: `index.html`, `about.html`, `book.html` (new), `contact.html` (new) in the repo root.
- Styles: `css/styles.css` (components + pages) and `css/global.css` (color variables, base typography). `css/reset.css` is unchanged.
- Shared header/footer/menu: `scripts/includes.js`. Each page has `<div id="header"></div>` and `<div id="footer"></div>` placeholders and loads the script at the end of `<body>`. **Approved (Mike, 2026-12-22): delete `scripts/script.js`** (test log only) and remove its `<script>` tags from the pages.
- Images: existing files in `assets/images/`.

### Data Sources

All content is hardcoded in HTML (static site, no CMS). The header/footer markup lives once, in `includes.js`. Missing content uses placeholders (see Decisions).

### User Interaction

- **Hamburger menu** (small screens):
  - Button toggles a dropdown panel under the header (dark brown, links stacked).
  - `aria-expanded` and `aria-controls` on the button.
  - Escape closes it, and focus returns to the button.
  - Choosing a link navigates away (page reload closes it).
- **Desktop:** inline links. Hover underlines; the current page has a thicker underline.
- **IngramSpark buttons** (Book "Order now", Home "Order the hardcover"): `target="_blank" rel="noopener"`, `href="#"` until the URL exists.
- **Internal links:**
  - "More about the book" and "Get the book" go to `book.html`.
  - "About me" goes to `about.html`.
  - "Read my story →" goes to `about.html#my-story`.
- **Forms** (contact, email signup): visually complete, but not connected. Real labels, `type="email"` and `required` attributes, so they're ready to connect.

### Customizer Settings

Not applicable (static site). Text is edited directly in HTML; header/footer in `includes.js`. Comments at the top of `includes.js` say where to edit.

### Decisions Made

- **Header/footer via JS injection** (Mike): one source prevents drift as the site grows; a brief flash is accepted. Alternatives considered: copying into each page, Jekyll, Eleventy.
- **Relative links** (`./index.html` etc.), because the live site sits under `/resilient-suffering/`. Home stays `./index.html` until the custom-domain project.
- **Google Fonts** link as the designer specified (the no-CDN rule is Shopify-only).
- **Hamburger dropdown panel** in header brown (Q4).
- **Email signup on Home only** (Q5): it would be excessive on every page.
- **All banners the same height** (Q3), Contact included. To confirm with the client.
- **Hardcover only for now** (Q2), but the purchase box is laid out so another format (likely a downloadable PDF) can be added later without a redesign.
- **Contact dropdown:** Questions about the book / Speaking engagements / Other (Q1). Provisional.
- **Placeholders in parentheses** with `<!-- PLACEHOLDER -->` comments; search "PLACEHOLDER" before launch.
- **Work on main**; no feature branch until there's a repo to merge into.

### Edge Cases to Handle

- **Layout jump:** reserve the header's height in CSS so content doesn't jump when the header is injected.
- **No-JS / script error:** no header or footer appears. Accepted trade-off; check every `includes.js` edit in the browser.
- **Mobile:** every two-column layout stacks; the book title (52–56px desktop) and headings scale down; four links collapse into the hamburger.
- **Images:** width/height attributes to prevent shifting; descriptive alt text; the book cover is a styled "(Book cover)" placeholder box.
- **Accessibility:** one `h1` per page (banner caption, or the book title on The Book page); visible focus styles; form labels tied to inputs; nav dividers drawn in CSS (as today) so screen readers skip them.
- **Current-page detection** works under the `/resilient-suffering/` subpath, at a bare `/`, and on a future domain.

### Out of Scope

- Connecting the contact form and email signup to a service
- Downloadable PDF / additional book formats
- Social media links (placeholder only)
- Custom domain, and switching Home links to `./`
- Swapping in the client's new photos
- Final copy (My story, endorsements, speaking topics, etc.)

### Dependencies

- Google Fonts (external)
- Existing images in `assets/images/`; existing color variables in `css/global.css`
- The future IngramSpark URL and form/email services (not blocking the build)

### Notes

- Build in phases: shared foundation (fonts, components, `includes.js`) → Home → About → The Book → Contact, reviewing each in the browser.
- Preview with VS Code Live Server or any local server. Template strings (not fetched partials) mean Live Server's reload script can't interfere.
- Before revamp work goes to the client's live repo: forms connected or hidden, placeholders filled.

### Needs Client Clarification

- Contact dropdown options (provisional set above)
- Banner heights (same for all, vs the mockup's shorter Contact banner)
- Social media platforms
- IngramSpark URL, (Price), (Release date), Tim's (Last name), (Contact email), (Speaking topics)
- Endorsements, "My story" text, book cover image
- Form and email-signup service

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# feature.md — v1.0

# Shopify Developer

# by Mike Muller

# https://mike-muller.dev

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
