import {
  SITE,
  community,
  essays,
  homeWriting,
  openSource,
  products,
  profile,
  sortedPublications,
  social,
  teaching,
  timeline,
  writingItems,
} from "./content.js";
import { skills } from "./skills.js";

export function pathOf(pathname) {
  return (pathname || "/").replace(/\/+$/, "") || "/";
}

export function readingMinutes(essay) {
  const words = essay.body
    .map((block) => (block.p || block.h || "").replace(/<[^>]+>/g, ""))
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function lagosNow() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function logoImg(logo, { className = "logo", eager = false } = {}) {
  if (!logo) return "";
  return `<img class="${className}${logo.tall ? " tall" : ""}${logo.blend ? " blend" : ""}" src="${logo.src}" alt="" width="${logo.width}" height="${logo.height}" ${eager ? "" : 'loading="lazy" '}decoding="async" />`;
}

function picture(image, sizes) {
  return `
          <picture>
            <source srcset="${image.webp}" sizes="${sizes}" type="image/webp" />
            <img src="${image.src}" alt="${escapeAttr(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" />
          </picture>`;
}

const ITEM_SIZES = "(max-width: 520px) calc(100vw - 40px), (max-width: 800px) 480px, 320px";
const CARD_SIZES = "(max-width: 640px) calc(100vw - 40px), (max-width: 1040px) 50vw, 484px";

function itemBody(entry, heading) {
  const tags = (entry.tags || [])
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");
  const extra = Array.isArray(entry.also) ? entry.also : [entry.also];
  const links = [entry, ...extra]
    .filter((link) => link?.href)
    .map((link) => `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`)
    .join("");
  return `
      <div class="num">${entry.num}</div>
      <div>
        <div class="year">${entry.year}</div>
        ${heading}
        <p>${entry.body}</p>
        ${tags ? `<div class="tags">${tags}</div>` : ""}
        ${links ? `<p class="visit">${links}</p>` : ""}
      </div>`;
}

function linkedItem(entry) {
  const mark = logoImg(entry.logo, { className: "mark" });
  const visual = entry.image
    ? `<a class="frame" href="${entry.href}" target="_blank" rel="noreferrer">${picture(entry.image, ITEM_SIZES)}
      </a>`
    : "";
  return `
    <article class="item reveal">
      ${itemBody(entry, `<h3${mark ? ' class="with-logo"' : ""}>${mark}${entry.name}</h3>`)}
      ${visual}
    </article>`;
}

function groupItem(entry) {
  let visual = "";
  if (entry.image) {
    visual = `<div class="frame">${picture(entry.image, ITEM_SIZES)}
      </div>`;
  } else if (entry.logo) {
    visual = `<div class="frame frame-logo">${logoImg(entry.logo, { className: "org-logo" })}</div>`;
  }
  return `
    <article class="item reveal">
      ${itemBody(entry, `<h3>${entry.name}</h3>`)}
      ${visual}
    </article>`;
}

function featuredCard(entry) {
  return `
    <a class="card reveal" href="${entry.href}" target="_blank" rel="noreferrer">
      <div class="frame">${picture(entry.image, CARD_SIZES)}
      </div>
      <div class="card-outlet">${logoImg(entry.logo)}<span>${entry.outlet}</span></div>
      <h3>${entry.title}</h3>
      <p class="card-type">${entry.type}</p>
    </a>`;
}

function piece(entry, href, heading = "h3") {
  const external = href.startsWith("http");
  return `
    <a class="piece reveal" href="${href}" ${external ? 'target="_blank" rel="noreferrer"' : ""}>
      <div>
        <${heading}>${entry.title}</${heading}>
        <p>${entry.dek}</p>
      </div>
      <div class="piece-meta">
        <span>${entry.date}</span>
        ${entry.source ? `<span>${entry.source}</span>` : ""}
      </div>
    </a>`;
}

function publication(entry, heading = "h3", eager = false) {
  return `
    <article class="piece pub reveal">
      <div>
        <${heading}><a href="${entry.href}" target="_blank" rel="noreferrer">${entry.title}</a></${heading}>
        ${entry.also ? `<p class="pub-extra"><a href="${entry.also.href}" target="_blank" rel="noreferrer">${entry.also.label}</a></p>` : ""}
      </div>
      <div class="piece-meta">
        ${logoImg(entry.logo, { eager })}
        <span>${entry.outlet}</span>
        <span>${entry.type}</span>
      </div>
    </article>`;
}

function portrait() {
  return `
          <figure class="portrait">
            <picture>
              <source srcset="/portrait.webp" type="image/webp" />
              <img src="/portrait.jpg" alt="Portrait of David Ochuko Yaya" width="1024" height="965" />
            </picture>
            <figcaption>David Ochuko Yaya, Lagos</figcaption>
          </figure>`;
}

export function home(clock = lagosNow()) {
  const featured = sortedPublications().filter((entry) => entry.featured).slice(0, 2);
  return {
    path: "/",
    title: "David Ochuko Yaya | CTO, Netan Technologies and Founder of Bidoro",
    description:
      "CTO at Netan Technologies and founder of Bidoro. Co-founder of Spendprofile and Ojarun. Lagos-based engineer building products people can trust.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        jobTitle: "CTO",
        worksFor: { "@type": "Organization", name: "Netan Technologies" },
        address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        image: `${SITE}/portrait.jpg`,
        url: SITE,
        sameAs: [
          "https://www.linkedin.com/in/davidochukoyaya/",
          "https://github.com/davidyayaochuko",
          "https://x.com/_Ogheneochuko",
          "https://medium.com/@davidyayaochuko",
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: profile.name,
        url: SITE,
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: "Funke",
        description: "A self-hosted personal assistant that runs on your own computer.",
        url: "https://github.com/davidyayaochuko/vaforyou",
        codeRepository: "https://github.com/davidyayaochuko/vaforyou",
        license: "https://opensource.org/license/mit",
        programmingLanguage: "TypeScript",
        isBasedOn: "https://github.com/zackfounder/social-media-automation-agent",
        contributor: [
          { "@type": "Person", name: "Yusuf Ibrahim" },
          { "@type": "Person", name: profile.name, url: SITE },
        ],
      },
    ],
    html: `
      <div class="wrap wide">
        <header class="hero">
          <div>
            <p class="kicker">Lagos | <time data-clock>${clock}</time> | ${profile.role}</p>
            <h1>I build hard products and keep them standing.</h1>
            <p class="lede">
              I own technology direction and engineering delivery at Netan Technologies.
              The same judgment shows up in three products people can use, statement intelligence,
              a trust-first marketplace, and market-to-doorstep commerce, and in the rooms where I teach cloud and DevOps.
            </p>
            <div class="meta-row">
              <span>Netan Technologies</span>
              <span>Spendprofile | Bidoro | Ojarun</span>
              <span>Open to Founding CTO / Head of Engineering</span>
            </div>
          </div>
          ${portrait()}
        </header>

        <section class="roles" aria-label="How I work">
          <article class="role reveal">
            <div class="num">01</div>
            <h2>The engineer</h2>
            <p>Nine years from frontline IT into multi-cloud platforms. Kubernetes, Terraform, and the unglamorous work of uptime, cost, and least privilege.</p>
          </article>
          <article class="role reveal">
            <div class="num">02</div>
            <h2>The founder</h2>
            <p>Founder of Bidoro, and co-founder of Spendprofile and Ojarun. Each product has a real constraint: honest numbers, safe trade, or a market run you should not have to make yourself.</p>
          </article>
          <article class="role reveal">
            <div class="num">03</div>
            <h2>The mentor</h2>
            <p>I teach the path I walked. Cloud and DevOps cohorts at Thrive Africa and MEQuest, and a community I built so people can get unstuck together.</p>
          </article>
        </section>

        <section class="block" id="work">
          <h2>Three products in market</h2>
          <p class="sub">Each one is a constraint, not a feature list.</p>
          ${products.map(linkedItem).join("")}
        </section>

        <section class="block" id="open-source">
          <h2>Open source</h2>
          <p class="sub">Work anyone can run, read and improve.</p>
          ${openSource.map(linkedItem).join("")}
        </section>

        <section class="block" id="teaching">
          <h2>Where I teach</h2>
          <p class="sub">Mentorship is part of the job, not a side hobby.</p>
          ${teaching.map(groupItem).join("")}
        </section>

        <section class="block" id="community">
          <h2>Community</h2>
          <p class="sub">Rooms where people grow together.</p>
          ${community.map(groupItem).join("")}
        </section>

        <section class="block" id="featured">
          <h2>Featured in</h2>
          <p class="sub">Recent press and opinion.</p>
          <div class="cards">
            ${featured.map(featuredCard).join("")}
          </div>
          <p class="more"><a href="/publications">All publications</a></p>
        </section>

        <section class="block" id="notes">
          <h2>Selected writing</h2>
          <p class="sub">Notes on trust, platforms, and the decisions behind the products.</p>
          <div class="writing-list">
            ${homeWriting().map((entry) => piece(entry, entry.href, "h3")).join("")}
          </div>
          <p class="more"><a href="/writing">All writing</a></p>
        </section>

        <section class="block" id="path">
          <h2>The path</h2>
          <p class="sub">Operator first. Then the platforms. Then the products.</p>
          <ul class="timeline">
            ${timeline.map((row) => `
              <li class="reveal">
                <div class="year">${row.year}</div>
                <div>
                  <strong>${row.title}</strong>
                  <div class="where">${row.where}</div>
                </div>
              </li>`).join("")}
          </ul>
        </section>

        <section class="block skills-block" id="skills">
          <p class="kicker">skills.md</p>
          <h2>The stack I actually run.</h2>
          <p class="sub">Clouds, platforms, and the unglamorous tools that keep a product standing.</p>
          <div class="skills" aria-label="Tools and platforms">
            ${skills.map((skill) => `
              <div class="skill reveal">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${skill.path}"/></svg>
                <span>${skill.name}</span>
              </div>`).join("")}
          </div>
        </section>

        <section class="talk" id="talk">
          <h2>Let’s talk.</h2>
          <p>I’m the CTO at Netan, and I still sit with students who are opening a cloud console for the first time. If you are building something that has to be trusted, or you want a founding technology lead, write to me.</p>
          <p>
            <a href="mailto:${profile.email}">${profile.email}</a>
            <button class="copy" type="button" data-copy="${profile.email}">Copy</button>
            <br />${profile.place}, remote-friendly
          </p>
          <div class="links">
            ${social.map((link) => `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`).join("")}
          </div>
        </section>
      </div>`,
  };
}

export function writingIndex(filter = "all") {
  const filters = ["All", "Products", "DevOps", "Teaching"];
  const rows = writingItems()
    .filter((entry) => filter === "all" || entry.topic.toLowerCase() === filter)
    .map((entry) => piece(entry, entry.href, "h2"))
    .join("");

  return {
    path: "/writing",
    title: "Writing | David Ochuko Yaya",
    description:
      "Essays and Medium posts from David Ochuko Yaya on Spendprofile, Bidoro, Ojarun, DevOps, and teaching cloud. Sorted newest first.",
    jsonLd: [],
    html: `
      <div class="wrap">
        <p class="kicker">Writing</p>
        <h1>Notes on trust, platforms, and shipping.</h1>
        <p class="lede">Longer pieces on the products I am building and the habits I teach. Shorter DevOps essays still live on Medium.</p>
        <div class="filters" role="tablist" aria-label="Filter writing">
          ${filters.map((name) => {
            const id = name.toLowerCase();
            const selected = filter === id;
            return `<button type="button" role="tab" data-filter="${id}" aria-selected="${selected}">${name}</button>`;
          }).join("")}
        </div>
        <div class="writing-list">
          ${rows || `<p class="empty">Nothing in this shelf yet.</p>`}
        </div>
      </div>`,
  };
}

export function publicationsIndex() {
  const items = sortedPublications();
  return {
    path: "/publications",
    title: "Publications | David Ochuko Yaya",
    description:
      "Press features, an opinion piece, and a guide covering Bidoro, Spendprofile, and published writing by David Ochuko Yaya.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Publications",
        itemListElement: items.map((entry, index) => {
          const authored = entry.type === "Opinion" || entry.type === "Guide";
          const article = {
            "@type": "NewsArticle",
            headline: entry.title,
            datePublished: entry.dateISO,
            url: entry.href,
            publisher: { "@type": "Organization", name: entry.outlet },
          };
          if (entry.image) {
            article.image = {
              "@type": "ImageObject",
              url: `${SITE}${entry.image.src}`,
              width: entry.image.width,
              height: entry.image.height,
            };
          }
          if (authored) {
            article.author = { "@type": "Person", name: profile.name, url: SITE };
          }
          return {
            "@type": "ListItem",
            position: index + 1,
            item: article,
          };
        }),
      },
    ],
    html: `
      <div class="wrap">
        <p class="kicker">Publications</p>
        <h1>Press and published writing.</h1>
        <p class="lede">Features are written about me or the products I build. Opinion pieces and guides are written by me.</p>
        <div class="writing-list">
          ${items.map((entry, index) => publication(entry, "h2", index < 2)).join("")}
        </div>
      </div>`,
  };
}

export function essayPage(essay) {
  const index = essays.findIndex((row) => row.slug === essay.slug);
  const next = essays[(index + 1) % essays.length];
  return {
    path: `/writing/${essay.slug}`,
    title: `${essay.title} | David Ochuko Yaya`,
    description: essay.dek,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: essay.title,
        description: essay.dek,
        datePublished: essay.dateISO,
        author: { "@type": "Person", name: profile.name, url: SITE },
        url: `${SITE}/writing/${essay.slug}`,
        image: `${SITE}/og.jpg`,
      },
    ],
    html: `
      <article class="essay">
        <p class="kicker">${essay.kicker}</p>
        <h1>${essay.title}</h1>
        <p class="by">${essay.date}, ${profile.name}, ${readingMinutes(essay)} min read</p>
        ${essay.body.map((block) => (block.h ? `<h2>${block.h}</h2>` : `<p>${block.p}</p>`)).join("")}
        ${essay.alsoOnMedium ? `<p class="also-medium"><a href="${essay.alsoOnMedium}" target="_blank" rel="noreferrer">Also on Medium</a></p>` : ""}
        <div class="essay-nav">
          <a href="/writing">All writing</a>
          <a href="/writing/${next.slug}">Next: ${next.title}</a>
        </div>
      </article>`,
  };
}

export function missing() {
  return {
    path: "/404",
    title: "Not found | David Ochuko Yaya",
    description: "That page is not on davidyayaochuko.com. Return to the home page, or open the writing and publications pages.",
    jsonLd: [],
    html: `
      <div class="wrap">
        <p class="kicker">404</p>
        <h1>That page is not here.</h1>
        <p class="lede"><a href="/">Back home</a> <a href="/writing">Writing</a></p>
      </div>`,
  };
}

export function viewFor(path, { filter = "all", clock } = {}) {
  if (path === "/") return home(clock);
  if (path === "/writing") return writingIndex(filter);
  if (path === "/publications") return publicationsIndex();
  const essay = essays.find((row) => path === `/writing/${row.slug}`);
  if (essay) return essayPage(essay);
  return missing();
}

export function canonicalFor(path) {
  if (path === "/404") return `${SITE}/404`;
  return `${SITE}${path === "/" ? "/" : path}`;
}

export function headTags(view) {
  const url = canonicalFor(view.path);
  const image = `${SITE}/og.jpg`;
  const json = (view.jsonLd || [])
    .map((node) => `<script type="application/ld+json">${JSON.stringify(node)}</script>`)
    .join("\n    ");
  return `
    <title>${escapeAttr(view.title)}</title>
    <meta name="description" content="${escapeAttr(view.description)}" />
    <link rel="canonical" href="${escapeAttr(url)}" />
    <meta property="og:type" content="${view.path.startsWith("/writing/") ? "article" : "website"}" />
    <meta property="og:title" content="${escapeAttr(view.title)}" />
    <meta property="og:description" content="${escapeAttr(view.description)}" />
    <meta property="og:url" content="${escapeAttr(url)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="David Ochuko Yaya, CTO, Netan Technologies and Founder of Bidoro" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(view.title)}" />
    <meta name="twitter:description" content="${escapeAttr(view.description)}" />
    <meta name="twitter:image" content="${image}" />
    ${json}`;
}
