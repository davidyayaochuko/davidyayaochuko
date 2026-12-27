import { lagosNow, pathOf, viewFor } from "./views.js";

const app = document.querySelector("#app");
const progress = document.querySelector("#progress");
const navToggle = document.querySelector(".nav-toggle");

const HOME_SECTIONS = ["work", "open-source", "teaching", "community", "skills", "talk"];

let writingFilter = "all";
let clockTimer = 0;

function setMeta(view) {
  document.title = view.title;
  const ensure = (selector, create) => {
    let node = document.head.querySelector(selector);
    if (!node) {
      node = create();
      document.head.appendChild(node);
    }
    return node;
  };

  ensure('meta[name="description"]', () => {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    return meta;
  }).setAttribute("content", view.description);

  ensure('link[rel="canonical"]', () => {
    const link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    return link;
  }).setAttribute("href", `https://davidyayaochuko.com${view.path === "/" ? "/" : view.path === "/404" ? "/404" : view.path}`);

  const pairs = [
    ["property", "og:title", view.title],
    ["property", "og:description", view.description],
    ["property", "og:url", `https://davidyayaochuko.com${view.path === "/" ? "/" : view.path}`],
    ["property", "og:type", view.path.startsWith("/writing/") ? "article" : "website"],
    ["property", "og:image", "https://davidyayaochuko.com/og.jpg"],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["property", "og:image:alt", "David Ochuko Yaya, CTO, Netan Technologies and Founder of Bidoro"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", view.title],
    ["name", "twitter:description", view.description],
    ["name", "twitter:image", "https://davidyayaochuko.com/og.jpg"],
  ];
  for (const [attr, key, value] of pairs) {
    ensure(`meta[${attr}="${key}"]`, () => {
      const meta = document.createElement("meta");
      meta.setAttribute(attr, key);
      return meta;
    }).setAttribute("content", value);
  }

  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((node) => node.remove());
  for (const node of view.jsonLd || []) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(node);
    document.head.appendChild(script);
  }
}

function setNav(path) {
  const hash = location.hash.replace("#", "");
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const key = link.dataset.nav;
    let current = false;
    if (path.startsWith("/writing")) current = key === "writing";
    else if (path.startsWith("/publications")) current = key === "publications";
    else if (path === "/" && HOME_SECTIONS.includes(hash)) current = key === hash;
    if (current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function spy() {
  if (pathOf(location.pathname) !== "/") return;
  const sections = HOME_SECTIONS
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const line = 120;
  let active = "";
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) active = section.id;
  }
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const key = link.dataset.nav;
    if (key === "writing" || key === "publications") {
      link.removeAttribute("aria-current");
      return;
    }
    if (key === active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function reveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((node) => node.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  nodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) node.classList.add("in");
    else observer.observe(node);
  });
}

function hashTarget() {
  const hash = location.hash;
  if (!hash || hash === "#") return null;
  try {
    return document.querySelector(hash);
  } catch {
    return null;
  }
}

function render({ scroll = true } = {}) {
  const path = pathOf(location.pathname);
  const view = viewFor(path, { filter: writingFilter, clock: lagosNow() });
  setMeta(view);
  app.innerHTML = view.html;
  app.dataset.view = path.startsWith("/writing/")
    ? "essay"
    : path === "/writing"
      ? "writing"
      : path === "/publications"
        ? "publications"
        : view.path === "/404"
          ? "missing"
          : "home";
  setNav(path);
  closeMenu();
  const target = path === "/" ? hashTarget() : null;
  if (target) {
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      spy();
    });
  } else if (scroll) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  reveal();
  tickProgress();
}

function go(url, { replace = false } = {}) {
  const next = new URL(url, location.origin);
  const same = next.pathname === location.pathname && next.hash === location.hash;
  if (same && next.hash) {
    hashTarget()?.scrollIntoView({ behavior: "instant", block: "start" });
    spy();
    return;
  }
  if (replace) history.replaceState({}, "", next);
  else history.pushState({}, "", next);
  render();
}

function closeMenu() {
  document.body.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.textContent = "Menu";
}

function tickProgress() {
  const essay = app.dataset.view === "essay";
  progress.hidden = !essay;
  if (!essay) {
    progress.style.width = "0";
    return;
  }
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = height > 0 ? window.scrollY / height : 0;
  progress.style.width = `${Math.min(1, Math.max(0, ratio)) * 100}%`;
}

document.addEventListener("click", (event) => {
  const filter = event.target.closest("[data-filter]");
  if (filter) {
    writingFilter = filter.dataset.filter;
    render({ scroll: false });
    document.querySelector(`[data-filter="${writingFilter}"]`)?.focus();
    return;
  }

  const copy = event.target.closest("[data-copy]");
  if (copy) {
    const value = copy.dataset.copy;
    navigator.clipboard.writeText(value).then(() => {
      const previous = copy.textContent;
      copy.textContent = "Copied";
      window.setTimeout(() => {
        copy.textContent = previous;
      }, 1600);
    }).catch(() => {
      copy.textContent = value;
    });
    return;
  }

  const link = event.target.closest("a[href]");
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href.startsWith("http") || href.startsWith("mailto:") || link.target === "_blank") return;
  event.preventDefault();
  go(href);
});

navToggle.addEventListener("click", () => {
  const open = !document.body.classList.contains("nav-open");
  document.body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.textContent = open ? "Close" : "Menu";
});

window.addEventListener("popstate", () => render());
window.addEventListener("scroll", () => {
  spy();
  tickProgress();
}, { passive: true });

history.scrollRestoration = "manual";
render();
clockTimer = window.setInterval(() => {
  const clock = document.querySelector("[data-clock]");
  if (clock) clock.textContent = lagosNow();
}, 1000);
void clockTimer;
