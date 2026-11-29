const SITE_ROOT = new URL("../../", import.meta.url);
const INDEX_URL = new URL("articles/index.json", SITE_ROOT);
const app = document.querySelector("#app");
const categoryList = document.querySelector("#category-list");
const categoryNav = document.querySelector(".category-nav");
const themeColor = document.querySelector('meta[name="theme-color"]');
const publicationDate = document.querySelector("#publication-date");
const PUBLICATION_NAME = "Ονειροπόλος";

let articles = [];
let activeCategory = "Όλα";
let themeTimer;

function applyLocalTimeTheme() {
  const now = new Date();
  const hour = now.getHours();
  const theme = hour >= 7 && hour < 19 ? "day" : "night";
  document.documentElement.dataset.theme = theme;
  themeColor?.setAttribute("content", theme === "day" ? "#fbf4f1" : "#1d2037");

  // Schedule the next change at 07:00 or 19:00 in the visitor's local time zone.
  const nextChange = new Date(now);
  if (hour >= 19 || hour < 7) {
    nextChange.setHours(7, 0, 0, 0);
    if (nextChange <= now) nextChange.setDate(nextChange.getDate() + 1);
  } else {
    nextChange.setHours(19, 0, 0, 0);
  }

  window.clearTimeout(themeTimer);
  themeTimer = window.setTimeout(applyLocalTimeTheme, Math.max(1000, nextChange.getTime() - now.getTime() + 50));
}

applyLocalTimeTheme();
window.addEventListener("focus", applyLocalTimeTheme);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) applyLocalTimeTheme();
});

publicationDate.textContent = new Intl.DateTimeFormat("el-GR", {
  day: "2-digit",
  month: "long",
  year: "numeric"
}).format(new Date()).toLocaleUpperCase("el-GR");

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

const FRONTMATTER_FIELDS = new Map([
  ["τίτλος", "title"], ["title", "title"],
  ["σύνδεσμος", "slug"], ["slug", "slug"],
  ["ημερομηνία", "date"], ["date", "date"],
  ["κατηγορία", "category"], ["category", "category"],
  ["συντάκτης", "author"], ["author", "author"],
  ["περίληψη", "excerpt"], ["excerpt", "excerpt"],
  ["εξώφυλλο", "cover"], ["cover", "cover"],
  ["προβεβλημένο", "featured"], ["featured", "featured"]
]);

function parseFrontmatter(markdown) {
  const normalized = markdown.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { metadata: {}, content: normalized };
  }

  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) return { metadata: {}, content: normalized };

  const metadata = {};
  for (const line of normalized.slice(4, end).split("\n")) {
    const separator = line.indexOf(":");
    if (separator < 1) continue;
    const sourceKey = line.slice(0, separator).trim().toLocaleLowerCase("el-GR");
    const key = FRONTMATTER_FIELDS.get(sourceKey);
    if (!key) continue;
    let value = line.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else if (value === "ναι" || value === "true") {
      value = true;
    } else if (value === "όχι" || value === "false") {
      value = false;
    }
    metadata[key] = value;
  }

  return { metadata, content: normalized.slice(end + 5).trim() };
}

function safeUrl(value, baseUrl, allowMailto = false) {
  try {
    const url = new URL(value, baseUrl);
    const allowed = ["http:", "https:"];
    if (allowMailto) allowed.push("mailto:");
    return allowed.includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function appendInline(parent, source, markdownUrl) {
  const tokenPattern = /(!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\))|(\[([^\]]+)\]\(([^\s)]+)(?:\s+"([^"]*)")?\))|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(\*([^*]+)\*)|(_([^_]+)_)|(`([^`]+)`)/g;
  let cursor = 0;
  let match;

  while ((match = tokenPattern.exec(source)) !== null) {
    if (match.index > cursor) parent.append(document.createTextNode(source.slice(cursor, match.index)));

    if (match[1]) {
      const imageUrl = safeUrl(match[3], markdownUrl);
      if (imageUrl) {
        const image = document.createElement("img");
        image.src = imageUrl;
        image.alt = match[2];
        image.loading = "lazy";
        image.decoding = "async";
        image.className = "inline-image";
        if (match[4]) image.title = match[4];
        parent.append(image);
      } else {
        parent.append(document.createTextNode(match[0]));
      }
    } else if (match[5]) {
      const href = safeUrl(match[7], markdownUrl, true);
      if (href) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = match[6];
        if (/^https?:/i.test(href)) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        if (match[8]) link.title = match[8];
        parent.append(link);
      } else {
        parent.append(document.createTextNode(match[0]));
      }
    } else if (match[9] || match[11] || match[13] || match[15]) {
      const element = document.createElement(match[9] || match[11] ? "strong" : "em");
      element.textContent = match[10] || match[12] || match[14] || match[16];
      parent.append(element);
    } else if (match[17]) {
      const code = document.createElement("code");
      code.textContent = match[18];
      parent.append(code);
    }

    cursor = tokenPattern.lastIndex;
  }

  if (cursor < source.length) parent.append(document.createTextNode(source.slice(cursor)));
}

function isSourcesHeading(value) {
  const normalized = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[·:：]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleUpperCase("el-GR");

  return [
    "ΠΗΓΕΣ",
    "ΠΗΓΕΣ ΚΑΙ ΑΝΑΦΟΡΕΣ",
    "ΠΗΓΕΣ ΚΑΙ ΒΙΒΛΙΟΓΡΑΦΙΑ",
    "ΒΙΒΛΙΟΓΡΑΦΙΑ",
    "ΒΙΒΛΙΟΓΡΑΦΙΑ ΚΑΙ ΠΗΓΕΣ"
  ].includes(normalized);
}

function sourceDomain(value) {
  try {
    return new URL(value).hostname.replace(/^www\./i, "");
  } catch {
    return "";
  }
}

function renderSourceEntry(rawLine, sequence, markdownUrl) {
  const line = rawLine.replace(/^\s*(?:[-*+]\s+|\d+[.)]\s+)/, "").trim();
  if (!line) return null;

  const markdownLinks = [...line.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
  const source = document.createElement("li");
  source.className = "article-source";

  const number = document.createElement("span");
  number.className = "article-source__number";
  number.setAttribute("aria-hidden", "true");
  number.textContent = String(sequence).padStart(2, "0");

  const content = document.createElement("div");
  content.className = "article-source__content";

  const title = document.createElement("p");
  title.className = "article-source__title";

  const actions = document.createElement("div");
  actions.className = "article-source__actions";

  const domains = [];
  let titleText = "";

  if (markdownLinks.length) {
    const first = markdownLinks[0];
    titleText = line.slice(0, first.index).replace(/\s*(?:[-–—:·])\s*$/, "").trim();
    if (!titleText) {
      titleText = /^https?:\/\//i.test(first[1]) ? "Διαδικτυακή πηγή" : first[1];
    }

    for (const [linkIndex, match] of markdownLinks.entries()) {
      const href = safeUrl(match[2], markdownUrl);
      if (!href) continue;

      const domain = sourceDomain(href);
      if (domain && !domains.includes(domain)) domains.push(domain);

      const link = document.createElement("a");
      link.className = "article-source__link";
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = /^https?:\/\//i.test(match[1])
        ? (markdownLinks.length > 1 ? `Άνοιγμα πηγής ${linkIndex + 1}` : "Άνοιγμα πηγής")
        : match[1];
      if (/^https?:\/\//i.test(match[1])) link.setAttribute("aria-label", `Άνοιγμα πηγής: ${titleText}`);
      actions.append(link);
    }
  } else {
    const rawUrlMatch = line.match(/https?:\/\/[^\s<>]+/i);
    if (rawUrlMatch) {
      const rawUrl = rawUrlMatch[0].replace(/[),.;:!?]+$/, "");
      const href = safeUrl(rawUrl, markdownUrl);
      titleText = line.slice(0, rawUrlMatch.index).replace(/\s*(?:[-–—:·])\s*$/, "").trim();
      if (!titleText) titleText = "Διαδικτυακή πηγή";

      if (href) {
        const domain = sourceDomain(href);
        if (domain) domains.push(domain);
        const link = document.createElement("a");
        link.className = "article-source__link";
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Άνοιγμα πηγής";
        link.setAttribute("aria-label", `Άνοιγμα πηγής: ${titleText}`);
        actions.append(link);
      }
    } else {
      titleText = line;
    }
  }

  appendInline(title, titleText, markdownUrl);
  content.append(title);

  if (domains.length || actions.childElementCount) {
    const meta = document.createElement("div");
    meta.className = "article-source__meta";

    if (domains.length) {
      const domain = document.createElement("span");
      domain.className = "article-source__domain";
      domain.textContent = domains.join(" · ");
      meta.append(domain);
    }

    if (actions.childElementCount) meta.append(actions);
    content.append(meta);
  }

  source.append(number, content);
  return source;
}

function renderSourcesSection(titleText, lines, startIndex, markdownUrl) {
  const section = document.createElement("section");
  section.className = "article-sources";
  section.setAttribute("aria-labelledby", "article-sources-heading");

  const header = document.createElement("header");
  header.className = "article-sources__header";

  const ornament = document.createElement("span");
  ornament.className = "article-sources__ornament";
  ornament.setAttribute("aria-hidden", "true");
  ornament.textContent = "✧";

  const headingGroup = document.createElement("div");
  headingGroup.className = "article-sources__heading-group";

  const eyebrow = document.createElement("span");
  eyebrow.className = "article-sources__eyebrow";
  eyebrow.textContent = "ΤΕΚΜΗΡΙΩΣΗ";

  const heading = document.createElement("h2");
  heading.className = "article-sources__title";
  heading.id = "article-sources-heading";
  appendInline(heading, titleText.replace(/[:：]\s*$/, "").trim(), markdownUrl);

  const description = document.createElement("p");
  description.className = "article-sources__description";
  description.textContent = "Βιβλιογραφία και διαδικτυακές αναφορές";

  headingGroup.append(eyebrow, heading, description);

  const list = document.createElement("ol");
  list.className = "article-sources__list";

  let index = startIndex;
  let sourceCount = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (/^\s{0,3}#{1,6}\s+/.test(line)) break;
    if (!line.trim() || /^\s{0,3}(?:[-*_]\s*){3,}$/.test(line)) {
      index++;
      continue;
    }

    sourceCount++;
    const entry = renderSourceEntry(line, sourceCount, markdownUrl);
    if (entry) list.append(entry);
    index++;
  }

  const count = document.createElement("span");
  count.className = "article-sources__count";
  count.textContent = `${sourceCount} ${sourceCount === 1 ? "ΑΝΑΦΟΡΑ" : "ΑΝΑΦΟΡΕΣ"}`;

  header.append(ornament, headingGroup, count);
  section.append(header);
  if (list.childElementCount) section.append(list);

  return { element: section, nextIndex: index };
}

function renderMarkdown(markdown, markdownUrl) {
  const fragment = document.createDocumentFragment();
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  let index = 0;

  const isBlockStart = line =>
    /^\s{0,3}(#{1,6})\s+/.test(line) ||
    /^\s{0,3}(!\[[^\]]*\]\([^)]*\))\s*$/.test(line) ||
    /^\s{0,3}(?:[-*_]\s*){3,}$/.test(line) ||
    /^\s{0,3}>/.test(line) ||
    /^\s{0,3}[-*+]\s+/.test(line) ||
    /^\s{0,3}\d+\.\s+/.test(line) ||
    /^\s{0,3}```/.test(line);

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index++; continue; }

    const heading = line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading && isSourcesHeading(heading[2])) {
      const sources = renderSourcesSection(heading[2], lines, index + 1, markdownUrl);
      fragment.append(sources.element);
      index = sources.nextIndex;
      continue;
    }

    if (heading) {
      const element = document.createElement(`h${heading[1].length}`);
      appendInline(element, heading[2], markdownUrl);
      fragment.append(element);
      index++;
      continue;
    }

    const imageLine = line.match(/^\s{0,3}!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)\s*$/);
    if (imageLine) {
      const imageUrl = safeUrl(imageLine[2], markdownUrl);
      if (imageUrl) {
        const figure = document.createElement("figure");
        figure.className = "article-figure";
        const image = document.createElement("img");
        image.src = imageUrl;
        image.alt = imageLine[1];
        image.loading = "lazy";
        image.decoding = "async";
        figure.append(image);
        const captionText = imageLine[3] || imageLine[1];
        if (captionText) {
          const caption = document.createElement("figcaption");
          caption.textContent = captionText;
          figure.append(caption);
        }
        fragment.append(figure);
      }
      index++;
      continue;
    }

    if (/^\s{0,3}(?:[-*_]\s*){3,}$/.test(line)) {
      fragment.append(document.createElement("hr"));
      index++;
      continue;
    }

    if (/^\s{0,3}```/.test(line)) {
      const codeLines = [];
      index++;
      while (index < lines.length && !/^\s{0,3}```/.test(lines[index])) codeLines.push(lines[index++]);
      if (index < lines.length) index++;
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = codeLines.join("\n");
      pre.append(code);
      fragment.append(pre);
      continue;
    }

    if (/^\s{0,3}>/.test(line)) {
      const quoteLines = [];
      while (index < lines.length && /^\s{0,3}>/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^\s{0,3}> ?/, ""));
        index++;
      }
      const quote = document.createElement("blockquote");
      const paragraph = document.createElement("p");
      appendInline(paragraph, quoteLines.join(" "), markdownUrl);
      quote.append(paragraph);
      fragment.append(quote);
      continue;
    }

    const unordered = line.match(/^\s{0,3}([-*+])\s+/);
    const ordered = line.match(/^\s{0,3}\d+\.\s+/);
    if (unordered || ordered) {
      const list = document.createElement(ordered ? "ol" : "ul");
      const pattern = ordered ? /^\s{0,3}\d+\.\s+(.+)$/ : /^\s{0,3}[-*+]\s+(.+)$/;
      while (index < lines.length) {
        const itemMatch = lines[index].match(pattern);
        if (!itemMatch) break;
        const item = document.createElement("li");
        appendInline(item, itemMatch[1], markdownUrl);
        list.append(item);
        index++;
      }
      fragment.append(list);
      continue;
    }

    const paragraphLines = [line.trim()];
    index++;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index])) {
      paragraphLines.push(lines[index].trim());
      index++;
    }
    const paragraph = document.createElement("p");
    appendInline(paragraph, paragraphLines.join(" "), markdownUrl);
    fragment.append(paragraph);
  }

  return fragment;
}

function formatDate(value) {
  if (!value) return "Χωρίς ημερομηνία";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("el-GR", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

function articleImage(article) {
  if (!article.cover) return null;
  return safeUrl(article.cover, article.url);
}

function articleCard(article, featured = false) {
  const imageUrl = articleImage(article);
  const articleHref = `#/article/${encodeURIComponent(article.slug)}`;
  const articleTitle = escapeHtml(article.title || "Χωρίς τίτλο");
  const category = escapeHtml(article.category || "Χωρίς κατηγορία");
  const excerpt = escapeHtml(article.excerpt || "");
  const author = escapeHtml(article.author || "Η Σύνταξη");
  const date = escapeHtml(formatDate(article.date));

  if (featured) {
    return `
      <article class="lead-story">
        ${imageUrl ? `<a class="lead-story__image-link" href="${articleHref}" tabindex="-1" aria-hidden="true"><img class="lead-story__image" src="${imageUrl}" alt="" loading="lazy"></a>` : ""}
        <div class="lead-story__content">
          <span class="article-kicker">${category}</span>
          <h3><a href="${articleHref}">${articleTitle}</a></h3>
          <p class="story-excerpt">${excerpt}</p>
          <div class="article-byline">Συντάκτης: ${author} &nbsp; · &nbsp; ${date}</div>
        </div>
      </article>`;
  }

  return `
    <article class="story-card">
      ${imageUrl ? `<a class="story-card__image-link" href="${articleHref}" tabindex="-1" aria-hidden="true"><img class="story-card__image" src="${imageUrl}" alt="" loading="lazy"></a>` : ""}
      <div class="story-card__body">
        <span class="article-kicker">${category}</span>
        <h3><a href="${articleHref}">${articleTitle}</a></h3>
        <p>${excerpt}</p>
        <div class="article-byline">${date} &nbsp; · &nbsp; ${author}</div>
      </div>
    </article>`;
}

function renderCategories() {
  const categories = [...new Set(articles.map(article => article.category).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
  const allCategories = ["Όλα", ...categories];
  categoryNav.hidden = categories.length === 0;

  if (!allCategories.includes(activeCategory)) activeCategory = "Όλα";
  categoryList.replaceChildren();
  for (const category of allCategories) {
    const button = document.createElement("button");
    button.className = `category-button${category === activeCategory ? " is-active" : ""}`;
    button.type = "button";
    button.dataset.category = category;
    button.textContent = category === "Όλα" ? "Όλα τα άρθρα" : category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      history.replaceState(null, "", "#/");
      renderCategories();
      renderHome();
    });
    categoryList.append(button);
  }
}

function renderHome() {
  document.title = PUBLICATION_NAME;
  const visible = articles.filter(article => activeCategory === "Όλα" || article.category === activeCategory);
  if (visible.length === 0) {
    app.innerHTML = `
      <section class="empty-edition" aria-labelledby="empty-edition-title">
        <span class="empty-edition__ornament" aria-hidden="true">☾</span>
        <p class="empty-edition__eyebrow">${new Date().getHours() >= 7 && new Date().getHours() < 19 ? "Καλημέρα, ονειροπόλε." : "Καλησπέρα, ονειροπόλε."}</p>
        <h1 id="empty-edition-title">Κάπου εδώ αρχίζουν τα όνειρα.</h1>
        <p>Οι σελίδες είναι ακόμη λευκές· περιμένουν την πρώτη ιστορία να τις ξυπνήσει.</p>
        <span class="empty-edition__signature">Πάρε τον χρόνο σου. Οι καλές ιστορίες δεν βιάζονται.</span>
      </section>`;
    return;
  }

  const lead = visible.find(article => article.featured) || visible[0];
  const remaining = visible.filter(article => article !== lead);
  const side = remaining.slice(0, 2);
  const archive = remaining.slice(2);

  app.innerHTML = `
    <div class="edition-line">
      <span class="edition-line__left">${activeCategory === "Όλα" ? "Η παρούσα έκδοση" : escapeHtml(activeCategory)}</span>
      <span class="edition-line__right">${visible.length} ${visible.length === 1 ? "άρθρο" : "άρθρα"} · Για όσους αγαπούν να χάνονται στις ιστορίες</span>
    </div>
    <section aria-labelledby="latest-heading">
      <div class="section-heading"><h2 id="latest-heading">Πρόσφατα άρθρα</h2><span>Ιστορίες από τον ορατό και τον αόρατο κόσμο</span></div>
      <div class="front-page-grid">
        ${articleCard(lead, true)}
        <div class="side-dispatches">
          ${side.length ? side.map(article => `
            <article class="side-dispatch">
              <span class="article-kicker">${escapeHtml(article.category || "Χωρίς κατηγορία")}</span>
              <h3><a href="#/article/${encodeURIComponent(article.slug)}">${escapeHtml(article.title || "Χωρίς τίτλο")}</a></h3>
              <p>${escapeHtml(article.excerpt || "")}</p>
              <div class="article-byline">${escapeHtml(formatDate(article.date))}</div>
            </article>`).join("") : `<p class="empty-state">Σύντομα θα προστεθούν κι άλλες ιστορίες.</p>`}
        </div>
      </div>
    </section>
    ${archive.length ? `
      <section class="archive-section" aria-labelledby="archive-heading">
        <div class="section-heading"><h2 id="archive-heading">Περισσότερες αναγνώσεις</h2><span>Από το συντακτικό γραφείο</span></div>
        <div class="archive-grid">${archive.map(article => articleCard(article)).join("")}</div>
      </section>` : ""}`;
}

function renderArticle(slug) {
  const article = articles.find(item => item.slug === slug);
  if (!article) {
    document.title = `Το άρθρο δεν είναι διαθέσιμο · ${PUBLICATION_NAME}`;
    app.innerHTML = `<div class="empty-state"><strong>Το άρθρο δεν βρέθηκε.</strong>Δεν υπάρχει καταχώριση στο αρχείο με αυτήν τη διεύθυνση.</div>`;
    return;
  }

  const category = escapeHtml(article.category || "Χωρίς κατηγορία");
  const title = escapeHtml(article.title || "Χωρίς τίτλο");
  document.title = `${article.title || "Χωρίς τίτλο"} · ${PUBLICATION_NAME}`;
  const excerpt = escapeHtml(article.excerpt || "");
  const author = escapeHtml(article.author || "Η Σύνταξη");
  const date = escapeHtml(formatDate(article.date));
  const body = renderMarkdown(article.content, article.url);

  const page = document.createElement("article");
  page.className = "article-page";
  const back = document.createElement("a");
  back.className = "back-link";
  back.href = "#/";
  back.textContent = "Επιστροφή στην αρχική σελίδα";

  const header = document.createElement("header");
  header.className = "article-header";
  header.innerHTML = `
    <span class="article-kicker">${category}</span>
    <h1>${title}</h1>
    <p class="article-deck">${excerpt}</p>
    <div class="article-meta"><span>Συντάκτης: ${author}</span><span class="article-meta__separator">✦</span><time>${date}</time></div>
    <hr class="article-header-rule">`;

  const prose = document.createElement("div");
  prose.className = "article-prose";
  prose.append(body);

  const endmark = document.createElement("div");
  endmark.className = "article-endmark";
  endmark.setAttribute("aria-hidden", "true");
  endmark.textContent = "✦  ✧  ✦";

  const footer = document.createElement("div");
  footer.className = "article-footer";
  footer.textContent = `Τέλος άρθρου · ${PUBLICATION_NAME}`;

  page.append(back, header, prose, endmark, footer);
  app.replaceChildren(page);
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

function handleRoute() {
  const match = window.location.hash.match(/^#\/article\/([^/?#]+)/);
  if (match) {
    let slug;
    try { slug = decodeURIComponent(match[1]); } catch { slug = match[1]; }
    renderArticle(slug);
  } else {
    renderHome();
  }
}

async function initialize() {
  try {
    const response = await fetch(INDEX_URL);
    if (!response.ok) throw new Error(`Could not load article index (${response.status}).`);
    const index = await response.json();
    const paths = Array.isArray(index) ? index : (index["άρθρα"] ?? index.articles);
    if (!Array.isArray(paths)) throw new Error("Το αρχείο καταλόγου πρέπει να περιέχει έναν πίνακα «άρθρα».");

    const loaded = await Promise.all(paths.map(async path => {
      const articleUrl = new URL(path, SITE_ROOT);
      const articleResponse = await fetch(articleUrl);
      if (!articleResponse.ok) throw new Error(`Could not load ${path} (${articleResponse.status}).`);
      const markdown = await articleResponse.text();
      const { metadata, content } = parseFrontmatter(markdown);
      const slug = String(metadata.slug || path.split("/").pop().replace(/\.md$/i, ""));
      return { ...metadata, slug, content, url: articleUrl };
    }));

    articles = loaded.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    renderCategories();
    handleRoute();
  } catch (error) {
    console.error(error);
    app.innerHTML = `<div class="error-state"><strong>Δεν ήταν δυνατή η φόρτωση της έκδοσης.</strong><p>Ελέγξτε ότι το αρχείο <code>articles/index.json</code> και όλα τα άρθρα που αναφέρονται σε αυτό έχουν δημοσιευτεί.</p></div>`;
  }
}

window.addEventListener("hashchange", handleRoute);
initialize();
