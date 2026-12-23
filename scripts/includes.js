/* ============================================================
 *  Shared header & footer markup
 *  EDIT HERE to update the nav or footer across all pages.
 *  Injected into <div id="header"></div> and <div id="footer"></div>.
 * *
 *  Links and image paths are relative (./page.html), because the live
 *  site is served from a subfolder (/resilient-suffering/). All pages
 *  must stay in the site's root folder for these paths to work.
 * ============================================================ */

{
  const NAV_LINKS = `
    <li><a href="./index.html">Home</a></li>
    <li><a href="./about.html">About me</a></li>
    <li><a href="./book.html">The Book</a></li>
    <li><a href="./contact.html">Contact</a></li>
  `;

  const HEADER_HTML = `
<header class="site-header">
  <div class="site-header__inner">
    <a class="site-header__logo" href="./index.html">
      <img src="./assets/images/resilient-suffering-logo-white.png" alt="Resilient Suffering home" width="800" height="270" />
    </a>
    <nav class="site-nav" aria-label="Main">
      <button class="site-nav__toggle" type="button" aria-expanded="false" aria-controls="site-nav-list">
        <span class="site-nav__toggle-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Menu</span>
      </button>
      <ul class="site-nav__list" id="site-nav-list">
        ${NAV_LINKS}
      </ul>
    </nav>
  </div>
</header>
`;

  const FOOTER_HTML = `
<footer class="site-footer">
  <div class="site-footer__inner">
    <a class="site-footer__logo" href="./index.html">
      <img src="./assets/images/resilient-suffering-logo-white.png" alt="Resilient Suffering home" width="800" height="270" loading="lazy" />
    </a>
    <nav class="site-footer__nav" aria-label="Footer">
      <ul>
        ${NAV_LINKS}
      </ul>
    </nav>
    <p class="site-footer__copy">
      &copy; <span data-year>2026</span> Resilient Suffering &middot;
      <a href="mailto:trob644@gmail.com">trob644@gmail.com</a>
    </p>
  </div>
</footer>
`;

  /* ============================================================
   *  Loader — don't edit below unless you're changing how it works.
   * ============================================================ */

  function inject(id, html) {
    const placeholder = document.getElementById(id);
    if (!placeholder) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    placeholder.replaceWith(...wrapper.childNodes);
  }

  inject("header", HEADER_HTML);
  inject("footer", FOOTER_HTML);

  // Mark the current page's links (header + footer nav).
  // "/", "/resilient-suffering/" and ".../index.html" all count as Home.
  // GitHub Pages also serves "/about" for about.html, so add ".html" if missing.
  let currentFile = location.pathname.split("/").pop() || "index.html";
  if (!currentFile.includes(".")) currentFile += ".html";

  document.querySelectorAll(".site-nav__list a, .site-footer__nav a").forEach((link) => {
    const linkFile = link.getAttribute("href").split("/").pop();
    if (linkFile === currentFile) link.setAttribute("aria-current", "page");
  });

  // Footer copyright year
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Mobile menu toggle (the hamburger only shows below 48rem; see styles.css)
  const header = document.querySelector(".site-header");
  const toggle = header?.querySelector(".site-nav__toggle");

  if (header && toggle) {
    const setMenuOpen = (open) => {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => {
      setMenuOpen(!header.classList.contains("is-open"));
    });

    // Escape closes the menu and returns focus to the button
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("is-open")) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    // Close the menu if the window grows to desktop width
    window.matchMedia("(width > 48rem)").addEventListener("change", (event) => {
      if (event.matches) setMenuOpen(false);
    });
  }
}
