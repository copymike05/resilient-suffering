# Implementation Plan: Site Revamp

Generated: 2026-12-22
Feature spec: `.claude/features/feature-site-revamp/feature.md`

## Summary

Rebuilds the Resilient Suffering static site to the client-approved mockups: Home and About revamped, new The Book and Contact pages, all in the designer's Google Fonts. A single `scripts/includes.js` injects the shared header (with a mobile hamburger) and footer into every page. Shared CSS components (`.btn`, `.card`, `.label`, `.sparkle-divider`, `.section` bands, `.book-promo`, `.banner`) live in `css/styles.css`, for reuse by future pages.

## Human-First Breakdown

### Human Tasks (no Shopify admin; static site)

No setup is required before building. These run in parallel and replace placeholders later.

#### Gather content from Tim
Placeholders are temporary; every one needs real content before launch. Search the HTML for `PLACEHOLDER` to see what's left.

- [ ] IngramSpark book URL
- [ ] Price and release date
- [Robinson is last name ] Tim's last name
- [trob644@gmail.com ] Contact email
- [ ] Speaking topics
- [ ] Book cover image
- [ ] Endorsements (name, title, quote ×3)
- [ ] "My story" text
- [ ] Social media platforms (later)

#### Confirm provisional decisions with Tim
These were decided for this iteration but flagged for the client.

- [We can change these later. These 3 options work for now. ] Contact dropdown options (Questions about the book / Speaking engagements / Other)
- [x ] All banners the same height (mockup shows a shorter Contact banner)
- [To be determined] Which service will handle the contact form and email signup

#### Preview setup
Pages need a local server for a reliable preview.

- [I'll be using VS Code Live Server. Not sure what other options would even be available. ] Use VS Code Live Server (or say if you use something else)

### Code Preparation (before any visitor touches the page)

1. Each page loads the four Google Fonts in its `<head>`.
2. Each page has an empty header placeholder at the top of `<body>`.
3. Each page has an empty footer placeholder at the bottom of `<body>`.
4. Each page loads `scripts/includes.js` as the last thing in `<body>`.
5. CSS reserves the header's height, so content doesn't jump when the header appears.
6. Page content is built from shared components that match the mockup.
7. Missing content shows as text in parentheses, with a `<!-- PLACEHOLDER -->` comment beside it.
8. The IngramSpark buttons have `href="#"`, open in a new tab, and are marked as placeholders.
9. Forms have real labels, input types and `required` attributes, but no submit target.

### Live Behavior (when a user interacts)

1. Visitor opens any page.
2. The script inserts the header in place of its placeholder.
3. The script inserts the footer in place of its placeholder.
4. The script works out the current page and marks its nav link as current (underlined).
5. The script writes the current year into the footer.
6. On a wide screen, the visitor sees the logo and four links in a row with dividers.
7. On a narrow screen, the visitor sees the logo and a hamburger button.
8. Visitor taps the hamburger; a dark-brown panel opens below the header with the links stacked.
9. Visitor taps the hamburger again; the panel closes.
10. Visitor opens the panel and presses Escape; the panel closes and focus returns to the button.
11. Visitor taps a link; the new page loads (menu closed).
12. Visitor clicks "Order now" or "Order the hardcover"; a new tab opens (placeholder for now).
13. Visitor clicks "Read my story →"; About opens at the My story section.
14. Visitor fills in a form and presses submit; nothing is sent (known and accepted this iteration).

## Files

### New Files
- `book.html` — The Book page
- `contact.html` — Contact page
- `scripts/includes.js` — shared header, footer, current-page marking, year, hamburger toggle

### Modified Files
- `index.html` — rebuilt to mockup page 1; fonts, placeholders, new script
- `about.html` — rebuilt to mockup page 2; fonts, placeholders, new script
- `css/global.css` — base typography (fonts, sizes, line-height) alongside the existing color variables
- `css/styles.css` — header/footer restyle, hamburger, shared components, page layouts; replaces `.main-text-wrapper`, `.about-text`, `.credentials`

### Deleted Files (approved by Mike, 2026-12-22)
- `scripts/script.js` — test log only

### Existing Patterns Reused
- Color variables in `global.css` (`--dark-brown`, `--dark-dark-brown`, `--light-brown`, `--lighter-brown`, `--mid-brown`, `--light-mid-brown`, `--white`)
- `.banner` + `.banner--home` / `.banner--about` (add `.banner--contact`), with shared heights per breakpoint
- Gradient-edge background from `.main-text-wrapper`, which moves into `.section`
- Breakpoints `38rem / 48rem / 64rem / 100rem`, written as `@media (width > …)`
- Nav divider drawn with `li + li` border (screen readers skip it)
- Native CSS nesting, as used in the current `styles.css`
- `site-` prefix for page-wide parts (`site-header`, `site-nav`, `site-footer`)

## Build Steps

### Step 1: Fonts and base typography

**Do:** Load the Google Fonts and set base type styles.
**Files:** `index.html`, `about.html`, `css/global.css`
**Details:**
- Add the two preconnect links and the stylesheet link from `.claude/context/reference/design-typography.md` to each `<head>`, before `css/styles.css`.
- In `global.css`:
  - Body (and inputs, selects, textareas): Lora, 1.125rem, line-height 1.6.
  - `h1`–`h3`: DM Serif Display, weight 400.
  - `.subtitle` and `blockquote`: Cormorant Garamond italic 500.
  - `.label` and `.btn`: Montserrat 600, uppercase, letter-spacing per spec.
- Convert all px values to rem. Section headings are ~2.25rem; smaller on phones.
- Replace the current Arial body font and the banner's Times font.

**Verify:** Home and About render in the new fonts. DevTools Network shows the fonts loading from fonts.gstatic.com.

### Step 2: Shared header/footer script

**Do:** Create the injection script, wire it into the existing pages, and remove the old script.
**Files:** `scripts/includes.js` (new), `index.html`, `about.html`, `scripts/script.js` (delete)
**Details:**
- Follow the josephmullerfiction.com `includes.js` structure:
  - `HEADER_HTML` and `FOOTER_HTML` template strings at the top, with an "EDIT HERE" comment.
  - An `inject(id, html)` loader below that replaces `<div id="header">` and `<div id="footer">`.
- Wrap everything in a block `{ … }` so nothing leaks into the global scope.
- Header markup:
  - `<header class="site-header">` containing the logo.
  - `<nav class="site-nav" aria-label="Main">` with a `<ul>` of four links: `./index.html`, `./about.html`, `./book.html`, `./contact.html`.
- Footer markup: `<footer class="site-footer">` with the logo, the four links, and `© <span data-year></span> Resilient Suffering · (Contact email)` plus a PLACEHOLDER comment.
- Current page:
  - Take the last path segment; empty or `index.html` counts as `index.html`.
  - Set `aria-current="page"` on matching links, in both the header and the footer nav.
  - This must work under `/resilient-suffering/`, at a bare `/`, and on a future domain.
- Fill in the footer year with `new Date().getFullYear()`.
- In each page, replace the inline header with `<div id="header"></div>`, replace `<footer>` with `<div id="footer"></div>`, and add `<script src="./scripts/includes.js"></script>` just before `</body>`. Remove the `script.js` tag from `<head>`.
- Delete `scripts/script.js`.

**Verify:**
- Header and footer appear on Home and About.
- The correct link is underlined on each page.
- The year is correct.
- No console errors.
- `scripts/script.js` is gone.

### Step 3: Header and footer styling plus hamburger menu

**Do:** Match the mockup's header and footer; add the mobile menu.
**Files:** `css/styles.css`, `scripts/includes.js`
**Details:**
- Header:
  - Dark-brown band; logo on the left, nav on the right.
  - Nav links in Montserrat 0.8125rem, letter-spacing .14em, uppercase.
  - Keep the `li + li` dividers; keep the thicker underline for `aria-current`.
- Reserve the header's height: give `#header` and `.site-header` the same min-height, so the injected header doesn't shift the page.
- Hamburger:
  - A `<button class="site-nav__toggle" aria-expanded="false" aria-controls="site-nav-list" aria-label="Menu">` with a three-line icon drawn in CSS.
  - Shown below the breakpoint where the four links fit; confirm in the browser, likely 48rem.
  - Below that breakpoint, the link list is hidden unless `.site-header.is-open`.
  - When open, a dark-brown panel spans the full width under the header, with links stacked and no dividers.
- Toggle code, in `includes.js` after injection:
  - Clicking the button toggles `is-open` and `aria-expanded`.
  - Escape closes the menu and returns focus to the button.
  - Close when the window grows past the breakpoint.
- Footer:
  - The darker band (`--dark-dark-brown`), with the logo, centered links and copyright on one row on desktop.
  - Stacked and centered on phones.

**Verify:**
- Desktop header and footer match the mockup.
- At a narrow width, the hamburger shows.
- Tapping it opens and closes the menu.
- Escape closes it.
- Tab reaches every link.
- A screen reader announces the menu as expanded or collapsed.

### Step 4: Shared components

**Do:** Build the reusable pieces once.
**Files:** `css/styles.css`
**Details:**
- `.btn`:
  - Filled dark brown with light text, small radius, Montserrat.
  - `.btn--outline`: transparent with a dark-brown border.
  - Visible focus style on both.
- `.label`: Montserrat 0.75rem, letter-spacing .18em, uppercase, mid-brown.
- `.card`: `--lighter-brown` background, about 1rem radius, padding. Add a `.card--light` variant (`--white`) for the endorsement cards.
- `.sparkle-divider`: "✦ ✦ ✦" centered, mid-brown, `aria-hidden="true"` in the markup.
- `.section` (tan band with the gradient edges, moved from `.main-text-wrapper`):
  - `.section--light`: flat `--lighter-brown`, full width.
  - `.section--dark`: `--dark-brown` with light text.
  - `.section__inner`: max-width 75rem, centered, with inline padding.
- `.book-promo` (cover + text):
  - `.book-promo--card`: the Home card on a lighter background.
  - `.book-promo--strip`: the compact About CTA.
  - `.book-promo--hero`: the large Book page version.
  - Cover placeholder: `.book-promo__cover`, a tan rounded box with a shadow and "(Book cover)" text. Swap in an `<img>` later.
- Two-column helper `.split` (text + image): stacks on mobile, side by side at 64rem.
- `.banner--contact`: the sunrise image, same as Home for now.

**Verify:** Checked as part of step 5. The components should look right in context on Home.

### Step 5: Home page

**Do:** Rebuild `index.html` to mockup page 1.
**Files:** `index.html`, `css/styles.css` (page-specific tweaks only)
**Details:**
- Banner: keep `.banner--home`; the headline becomes the italic DM Serif caption (`h1`).
- `.section`, containing:
  - A `.book-promo--card` with:
    - label "The new book · Hardcover (Release date)"
    - title `h2` and `.subtitle`
    - pitch paragraph
    - `.btn` "Order the hardcover" (IngramSpark placeholder, new tab)
    - `.btn--outline` "More about the book" (→ `./book.html`)
  - A `.split` "Why I wrote this book": three paragraphs, a "Read my story →" link to `./about.html#my-story`, and the `tim-being-resilient.jpg` image.
- `.section--light` "Inside the book": the sparkle divider, `h2`, centered paragraph.
- `.section` "Meet the author": `.split` with `resilient-profile-pic.jpg`, label, `h2` "Pastor and board-certified chaplain", paragraph, `.btn--outline` "About me".
- `.section--dark` "You are not alone":
  - Sparkle divider, `h2`, line of text.
  - Signup form: a visually hidden label plus an email input with placeholder text "Your email address", and a "Sign up" button. No action; marked with a PLACEHOLDER comment.
- All images get width/height attributes and descriptive alt text.

**Verify:** Desktop matches mockup page 1; phone stacks cleanly. **Mike reviews desktop and mobile.**

### Step 6: About page

**Do:** Rebuild `about.html` to mockup page 2.
**Files:** `about.html`, `css/styles.css`
**Details:**
- Banner `.banner--about` with "About me" (`h1`).
- `.section`, containing:
  - A `.split` with three bio paragraphs and the portrait.
  - A reversed `.split` (image left) with `id="my-story"`, `h2` "My story", the placeholder paragraph "(Tim's story in his own words…)", and `tim-being-resilient.jpg`.
  - A `.card` "Credentials" with the existing five list items.
- `.section--light` with a `.book-promo--strip`: cover placeholder, title, subtitle, `.btn` "Get the book" (→ `./book.html`).
- Remove the old `.about-text` and `.credentials` markup and CSS.

**Verify:**
- Desktop matches mockup page 2.
- `about.html#my-story` scrolls to the section, not hidden under the header.
- Phone stacks cleanly, with the image above the text where it reads better.

**Mike reviews.**

### Step 7: The Book page (new)

**Do:** Create `book.html` from mockup page 3.
**Files:** `book.html` (new), `css/styles.css`
**Details:**
- Same `<head>` (title "Resilient Suffering | The Book"), header and footer placeholders, and script.
- No banner, so the book title is the page's `h1`.
- `.section` with `.book-promo--hero`:
  - Cover placeholder.
  - Label "Hardcover · (Release date)".
  - `h1` title, `.subtitle`, "by Tim (Last name)".
  - Description paragraph.
  - Purchase box `.purchase`:
    - A `.card` holding the label "Hardcover", "(Price)", and `.btn` "Order now" (IngramSpark placeholder, new tab).
    - Laid out so a second format box (a future PDF) can sit beside it.
- `.section--light` with two columns, "Who this book is for" and "How it's written".
- `.section` "What readers are saying":
  - Sparkle divider and `h2`.
  - Three `.card--light` endorsement cards, each a `<figure>` with a `<blockquote>` "(Endorsement from a pastor, chaplain or reader)" and a `<figcaption>` "(Name, title)", all marked PLACEHOLDER.
  - Three columns on desktop, stacked on mobile.

**Verify:** Matches mockup page 3. "The Book" is underlined in the nav. Order opens a new tab. **Mike reviews.**

### Step 8: Contact page (new)

**Do:** Create `contact.html` from mockup page 4.
**Files:** `contact.html` (new), `css/styles.css`
**Details:**
- Same `<head>` (title "Resilient Suffering | Contact"), placeholders and script.
- Banner `.banner--contact` with "Contact" (`h1`), same height as the others.
- `.section` with a two-column layout (form wider, cards narrower):
  - Left: `h2` "Send a message", intro paragraph, and a `.card` form:
    - Name and Email side by side on desktop, each with a `<label for>`.
    - A select "What is this about?" with the options Questions about the book / Speaking engagements / Other.
    - A message textarea.
    - `.btn` "Send message".
    - Inputs on a `--white` background with a light-brown border.
    - No action; marked PLACEHOLDER.
  - Right:
    - `.card` "Invite Tim to speak", with the paragraph and "Topics: (Speaking topics)".
    - `.card` "Other ways to connect", with "Email: (Contact email)" and "(Social media links)".

**Verify:** Matches mockup page 4. Every label focuses its field when clicked. The layout stacks on a phone. **Mike reviews.**

### Step 9: Final pass

**Do:** A cross-page check of responsiveness, accessibility and consistency.
**Files:** any, as needed
**Details:**
- Check each page at 375px, 768px, 1024px and 1440px+.
- Keyboard-only walkthrough of every page.
- Exactly one `h1` per page.
- Alt text on every image.
- No leftover old classes in the CSS.
- Search for `PLACEHOLDER` and list the results in the QA file.

**Verify:** The QA checklist passes.

### Step 10: Project log

**Do:** Add the revamp entry to `.claude/context/OUTPUT-project-log.md`: files, decisions, trade-offs, launch blockers.

## Risks & Considerations

- **Big rewrite** of `index.html`, `about.html` and `styles.css`. Approved as part of the revamp. Old page-specific classes are replaced by shared components. A review checkpoint follows each page.
- **Single point of failure:** a syntax error in `includes.js` removes the header and footer on every page. Check the browser and console after each edit.
- **Mobile layouts are judgment calls** (the mockup is desktop only). Mike reviews them at each page.
- **Not launch-ready:** forms aren't connected, and the placeholders aren't filled. Don't push to the client's repo until resolved.
- **Anchor link under the header:** the `#my-story` jump may need `scroll-margin-top` so the heading isn't hidden.
- **Google Fonts** add a small external request. Accepted.
- **Duplicate photos** remain until the client supplies new ones.

## Open Questions

None blocking the build. Client items are tracked in `feature.md` → Needs Client Clarification.
