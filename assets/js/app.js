const SITE_ROOT = new URL("../../", import.meta.url);
const INDEX_URL = new URL("articles/index.json", SITE_ROOT);
const app = document.querySelector("#app");
const categoryList = document.querySelector("#category-list");
const categoryNav = document.querySelector(".category-nav");
const themeColor = document.querySelector('meta[name="theme-color"]');
const publicationDate = document.querySelector("#publication-date");
const PUBLICATION_NAME = "Ονειροπόλος";
const IMAGE_DIMENSIONS = Object.freeze({"assets/images/nomisma-trapezes-naites-ippotes/52.jpg":[669,446],"assets/images/nomisma-trapezes-naites-ippotes/8af66c5dc58816bc268078f0a282584e.jpg":[600,579],"assets/images/nomisma-trapezes-naites-ippotes/Banchieri-LN-1024x693-1-768x520.jpg":[768,520],"assets/images/nomisma-trapezes-naites-ippotes/The-execution-of-Jacques-de-Molay.jpg":[460,623],"assets/images/nomisma-trapezes-naites-ippotes/a16d1e6fcbb1444ee1d1ce39583e6b9f-678x381-1.jpg":[678,381],"assets/images/nomisma-trapezes-naites-ippotes/ducat-1519.jpg":[805,398],"assets/images/apokryfos-symvolismos-lambda/41HstRNAH1L.jpg":[333,500],"assets/images/apokryfos-symvolismos-lambda/Capture-768x724.png":[768,724],"assets/images/apokryfos-symvolismos-lambda/Five-Eyes-1-768x480.jpg":[768,480],"assets/images/apokryfos-symvolismos-lambda/atlantis_lost_empire.jpg":[400,299],"assets/images/apokryfos-symvolismos-lambda/child-sacrifice-to-canaanite-gods.png":[304,400],"assets/images/apokryfos-symvolismos-lambda/dfg.png":[737,327],"assets/images/apokryfos-symvolismos-lambda/sparta_logo.png":[622,250],"assets/images/apokryfos-symvolismos-lambda/unnamed.jpg":[512,270],"assets/images/apokryfos-symvolismos-lambda/zipped-mouth-300x225-1.png":[300,225],"assets/images/diafores-ellinikis-kai-evraikis-palias-diathikis/masoretic-text.jpg":[735,734],"assets/images/diafores-ellinikis-kai-evraikis-palias-diathikis/septua.jpg":[300,406],"assets/images/diafores-ellinikis-kai-evraikis-palias-diathikis/septua2-1-701x1024.jpg":[701,1024],"assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/1-WXWR_ldDlS7rYlTR37mpbg-768x567.jpeg":[768,567],"assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/1336203152-gnostic-1.jpg":[500,428],"assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/29983-cain-slaying-abel-jacopo-palma-1590.800w.tn_-768x510.jpg":[768,510],"assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/Jesus_Image_on_a_Manichaean_Temple_Banner-768x788.jpg":[768,788],"assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/bsbr210402400l.jpg":[600,504],"assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/cross-symbol.gif":[400,324],"assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/mother-mandaean-mandi-evas-art-design-220x300.jpg":[220,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/112403638_hi035796561-768x432.jpg":[768,432],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/140828132531-02-world-war-ii-0828-768x432.jpg":[768,432],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/19193965279-225x300.jpg":[225,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/51OVv9dmIWL._AC_SY780_-234x300.jpg":[234,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/51V3DUlAyNL._AC_SY780_-200x300.jpg":[200,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/800px-Emblem_of_the_Nazi_German_Antarctic_Expedition.svg_-300x300.png":[300,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/91cPFUMUoL._AC_UL600_SR600600_-300x300.jpg":[300,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/BlackSun.svg_-300x300.png":[300,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Bundesarchiv_Bild_146-1973-010-11_Schwester_in_einem_Lebensbornheim-751x1024.jpg":[751,1024],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Deutsches_Reich_Mothers_Cross_of_Honour-207x300.jpg":[207,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Flag_of_the_Order_of_New_Templars.svg_-300x200.png":[300,200],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/IMG_1299-768x576.jpg":[768,576],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Julleuchtergroup-797-768x512.jpg":[768,512],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Lebensborn-Germany-2ba71c5-300x199.jpg":[300,199],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Recreated_Color-07H-248x300.png":[248,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Thule_Society.png":[600,941],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Vril-ya_bazaar_program_cover-227x300.jpg":[227,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/img_5725-239x300.jpg":[239,300],"assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/methode_times_prod_web_bin_60dbb238-e9cd-11e8-a9c0-ffbf0f2a8629-1.png":[750,500],"assets/images/o-vios-tou-apostolikou-patera-polykarpou/1.jpg":[964,971],"assets/images/o-vios-tou-apostolikou-patera-polykarpou/9aafda6cfe89a14d462e11afdb6ea99d-the-cathedral-venice-italy.jpg":[624,351],"assets/images/o-vios-tou-apostolikou-patera-polykarpou/Burghers_michael_saintpolycarp-227x300.jpg":[227,300],"assets/images/o-vios-tou-apostolikou-patera-polykarpou/delete-768x487.png":[768,487],"assets/images/o-vios-tou-apostolikou-patera-polykarpou/policarpo-227x300.jpg":[227,300]});
const WEBP_IMAGE_PATHS = new Set(["assets/images/apokryfos-symvolismos-lambda/Capture-768x724.png","assets/images/apokryfos-symvolismos-lambda/Five-Eyes-1-768x480.jpg","assets/images/apokryfos-symvolismos-lambda/atlantis_lost_empire.jpg","assets/images/apokryfos-symvolismos-lambda/child-sacrifice-to-canaanite-gods.png","assets/images/apokryfos-symvolismos-lambda/dfg.png","assets/images/apokryfos-symvolismos-lambda/sparta_logo.png","assets/images/apokryfos-symvolismos-lambda/unnamed.jpg","assets/images/apokryfos-symvolismos-lambda/zipped-mouth-300x225-1.png","assets/images/diafores-ellinikis-kai-evraikis-palias-diathikis/septua.jpg","assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/bsbr210402400l.jpg","assets/images/gnostikes-sektes-kai-oi-pepoithiseis-tous/mother-mandaean-mandi-evas-art-design-220x300.jpg","assets/images/nomisma-trapezes-naites-ippotes/8af66c5dc58816bc268078f0a282584e.jpg","assets/images/nomisma-trapezes-naites-ippotes/Banchieri-LN-1024x693-1-768x520.jpg","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/800px-Emblem_of_the_Nazi_German_Antarctic_Expedition.svg_-300x300.png","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/BlackSun.svg_-300x300.png","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Deutsches_Reich_Mothers_Cross_of_Honour-207x300.jpg","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Flag_of_the_Order_of_New_Templars.svg_-300x200.png","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Julleuchtergroup-797-768x512.jpg","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Lebensborn-Germany-2ba71c5-300x199.jpg","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Recreated_Color-07H-248x300.png","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Thule_Society.png","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/Vril-ya_bazaar_program_cover-227x300.jpg","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/img_5725-239x300.jpg","assets/images/o-nazismos-kai-oi-apokryfistikes-tou-kataboles/methode_times_prod_web_bin_60dbb238-e9cd-11e8-a9c0-ffbf0f2a8629-1.png","assets/images/o-vios-tou-apostolikou-patera-polykarpou/Burghers_michael_saintpolycarp-227x300.jpg","assets/images/o-vios-tou-apostolikou-patera-polykarpou/delete-768x487.png"]);

let articles = [];
let activeCategory = "Όλα";

const themeToggle = document.querySelector("#theme-toggle");
const themeToggleLabel = document.querySelector("#theme-toggle-label");
const THEME_STORAGE_KEY = "oneiropolos-theme";

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "night" ? "night" : "day";
  } catch {
    return "day";
  }
}

function applyTheme(theme, persist = false) {
  const selectedTheme = theme === "night" ? "night" : "day";
  document.documentElement.dataset.theme = selectedTheme;
  themeColor?.setAttribute("content", selectedTheme === "night" ? "#1d2037" : "#fbf4f1");
  themeToggle?.setAttribute("aria-checked", String(selectedTheme === "night"));
  themeToggleLabel && (themeToggleLabel.textContent = selectedTheme === "night" ? "Σεληνιακή όψη" : "Ηλιακή όψη");
  themeToggle?.setAttribute("aria-label", "Εναλλαγή ηλιακής και σεληνιακής όψης");
  if (themeToggle) {
    themeToggle.title = selectedTheme === "night" ? "Μετάβαση στην ηλιακή όψη" : "Μετάβαση στη σεληνιακή όψη";
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
    } catch {
      // Η εναλλαγή παραμένει λειτουργική και χωρίς διαθέσιμο localStorage.
    }
  }
}

applyTheme(getSavedTheme());
themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "night" ? "day" : "night";
  applyTheme(nextTheme, true);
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

function getSiteAssetPath(value) {
  try {
    const url = new URL(value, SITE_ROOT);
    const rootPath = SITE_ROOT.pathname.endsWith("/") ? SITE_ROOT.pathname : `${SITE_ROOT.pathname}/`;
    if (url.origin !== SITE_ROOT.origin || !url.pathname.startsWith(rootPath)) return null;
    return decodeURIComponent(url.pathname.slice(rootPath.length));
  } catch {
    return null;
  }
}

function getOptimizedImageUrl(value) {
  try {
    const url = new URL(value, SITE_ROOT);
    const rootPath = SITE_ROOT.pathname.endsWith("/") ? SITE_ROOT.pathname : `${SITE_ROOT.pathname}/`;
    if (url.origin !== SITE_ROOT.origin || !url.pathname.startsWith(rootPath)) return null;
    const assetPath = getSiteAssetPath(url.href);
    if (!assetPath || !WEBP_IMAGE_PATHS.has(assetPath)) return null;
    url.pathname = url.pathname.replace(/\.(?:jpe?g|png)$/i, ".webp");
    return url.href;
  } catch {
    return null;
  }
}

function getImageDimensions(value) {
  const path = getSiteAssetPath(value);
  return path ? IMAGE_DIMENSIONS[path] ?? null : null;
}

function responsivePictureMarkup(value, className, options = {}) {
  const imageUrl = escapeHtml(value);
  const optimizedUrl = getOptimizedImageUrl(value);
  const dimensions = getImageDimensions(value);
  const sizeAttributes = dimensions ? ` width="${dimensions[0]}" height="${dimensions[1]}"` : "";
  const loading = options.loading === "eager" ? "eager" : "lazy";
  const priority = options.priority ? ' fetchpriority="high"' : (loading === "lazy" ? ' fetchpriority="low"' : "");
  const source = optimizedUrl
    ? `<source type="image/webp" srcset="${escapeHtml(optimizedUrl)}">`
    : "";

  return `<picture class="responsive-picture">${source}<img class="${className}" src="${imageUrl}" alt="${escapeHtml(options.alt ?? "")}"${sizeAttributes} loading="${loading}" decoding="async"${priority}></picture>`;
}

function createResponsivePicture(value, options = {}) {
  const picture = document.createElement("picture");
  picture.className = options.inline ? "inline-picture" : "responsive-picture";

  const optimizedUrl = getOptimizedImageUrl(value);
  if (optimizedUrl) {
    const source = document.createElement("source");
    source.type = "image/webp";
    source.srcset = optimizedUrl;
    picture.append(source);
  }

  const image = document.createElement("img");
  image.src = value;
  image.alt = options.alt ?? "";
  image.className = options.className ?? "";
  image.loading = options.loading === "eager" ? "eager" : "lazy";
  image.decoding = "async";
  if (options.priority) image.fetchPriority = "high";
  else image.fetchPriority = "low";
  if (options.title) image.title = options.title;

  const dimensions = getImageDimensions(value);
  if (dimensions) {
    image.width = dimensions[0];
    image.height = dimensions[1];
  }

  picture.append(image);
  return picture;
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
        parent.append(createResponsivePicture(imageUrl, {
          alt: match[2],
          title: match[4],
          className: "inline-image",
          inline: true,
          loading: "lazy"
        }));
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

function splitMarkdownTableRow(line) {
  let value = line.trim();
  if (value.startsWith("|")) value = value.slice(1);
  if (value.endsWith("|")) value = value.slice(0, -1);
  return value.split("|").map(cell => cell.trim().replace(/\\\|/g, "|"));
}

function isMarkdownTableStart(lines, index) {
  if (index < 0 || index + 1 >= lines.length || !lines[index].includes("|")) return false;
  if (!lines[index + 1].includes("|")) return false;
  const separators = splitMarkdownTableRow(lines[index + 1]);
  return separators.length > 1 && separators.every(cell => /^:?-{3,}:?$/.test(cell));
}

function appendMarkdownTableCell(value, cell, markdownUrl) {
  const paragraphs = value.split(/<br>\s*<br>/i);
  for (const paragraphText of paragraphs) {
    const paragraph = document.createElement("p");
    const lines = paragraphText.split(/<br>/i);
    lines.forEach((line, lineIndex) => {
      if (lineIndex) paragraph.append(document.createElement("br"));
      appendInline(paragraph, line, markdownUrl);
    });
    cell.append(paragraph);
  }
}

function renderMarkdownTable(lines, startIndex, markdownUrl) {
  const headers = splitMarkdownTableRow(lines[startIndex]);
  const wrapper = document.createElement("div");
  wrapper.className = "article-table-scroll";
  wrapper.tabIndex = 0;
  wrapper.setAttribute("role", "region");
  wrapper.setAttribute("aria-label", `Συγκριτικός πίνακας: ${headers.join(", ")}. Σε μικρές οθόνες μπορείτε να μετακινηθείτε οριζόντια.`);

  const table = document.createElement("table");
  table.className = "article-table";
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  for (const label of headers) {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = label;
    headerRow.append(th);
  }
  thead.append(headerRow);

  const tbody = document.createElement("tbody");
  let index = startIndex + 2;
  while (index < lines.length && lines[index].trim() && lines[index].includes("|")) {
    const values = splitMarkdownTableRow(lines[index]);
    if (values.length === headers.length) {
      const row = document.createElement("tr");
      values.forEach((value, cellIndex) => {
        const cell = document.createElement("td");
        if (cellIndex === 3) cell.className = "article-table__interpretation";
        appendMarkdownTableCell(value, cell, markdownUrl);
        row.append(cell);
      });
      tbody.append(row);
    }
    index++;
  }

  table.append(thead, tbody);
  wrapper.append(table);
  return { element: wrapper, nextIndex: index };
}

function renderMarkdown(markdown, markdownUrl) {
  const fragment = document.createDocumentFragment();
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  let index = 0;
  let prioritizedArticleImage = false;

  const isBlockStart = (line, lineIndex) =>
    /^\s{0,3}(#{1,6})\s+/.test(line) ||
    /^\s{0,3}(!\[[^\]]*\]\([^)]*\))\s*$/.test(line) ||
    /^\s{0,3}(?:[-*_]\s*){3,}$/.test(line) ||
    /^\s{0,3}>/.test(line) ||
    /^\s{0,3}[-*+]\s+/.test(line) ||
    /^\s{0,3}\d+\.\s+/.test(line) ||
    /^\s{0,3}```/.test(line) ||
    isMarkdownTableStart(lines, lineIndex);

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

    if (isMarkdownTableStart(lines, index)) {
      const table = renderMarkdownTable(lines, index, markdownUrl);
      fragment.append(table.element);
      index = table.nextIndex;
      continue;
    }

    const imageLine = line.match(/^\s{0,3}!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)\s*$/);
    if (imageLine) {
      const imageUrl = safeUrl(imageLine[2], markdownUrl);
      if (imageUrl) {
        const figure = document.createElement("figure");
        figure.className = "article-figure";
        const isPriorityImage = !prioritizedArticleImage;
        prioritizedArticleImage = true;
        figure.append(createResponsivePicture(imageUrl, {
          alt: imageLine[1],
          title: imageLine[3],
          loading: isPriorityImage ? "eager" : "lazy",
          priority: isPriorityImage
        }));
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
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index], index)) {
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
  const date = escapeHtml(formatDate(article.date));

  if (featured) {
    return `
      <article class="lead-story">
        ${imageUrl ? `<a class="lead-story__image-link" href="${articleHref}" tabindex="-1" aria-hidden="true">${responsivePictureMarkup(imageUrl, "lead-story__image", { loading: "eager", priority: true })}</a>` : ""}
        <div class="lead-story__content">
          <span class="article-kicker">${category}</span>
          <h3><a href="${articleHref}">${articleTitle}</a></h3>
          <p class="story-excerpt">${excerpt}</p>
          <div class="article-byline">${date}</div>
        </div>
      </article>`;
  }

  return `
    <article class="story-card">
      ${imageUrl ? `<a class="story-card__image-link" href="${articleHref}" tabindex="-1" aria-hidden="true">${responsivePictureMarkup(imageUrl, "story-card__image", { loading: "lazy" })}</a>` : ""}
      <div class="story-card__body">
        <span class="article-kicker">${category}</span>
        <h3><a href="${articleHref}">${articleTitle}</a></h3>
        <p>${excerpt}</p>
        <div class="article-byline">${date}</div>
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
    button.textContent = category === "Όλα" ? "Όλες οι μελέτες" : category;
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
      <span class="edition-line__right">${visible.length} ${visible.length === 1 ? "μελέτη" : "μελέτες"} · Για όσους αγαπούν να χάνονται στις ιστορίες</span>
    </div>
    <section aria-labelledby="latest-heading">
      <div class="section-heading"><h2 id="latest-heading">Πρόσφατες μελέτες</h2><span>Ιστορίες από τον ορατό και τον αόρατο κόσμο</span></div>
      <div class="front-page-grid">
        ${articleCard(lead, true)}
        <div class="side-dispatches">
          ${side.length ? side.map(article => `
            <article class="side-dispatch">
              <span class="article-kicker">${escapeHtml(article.category || "Χωρίς κατηγορία")}</span>
              <h3><a href="#/article/${encodeURIComponent(article.slug)}">${escapeHtml(article.title || "Χωρίς τίτλο")}</a></h3>
              <p>${escapeHtml(article.excerpt || "")}</p>
              <div class="article-byline">${escapeHtml(formatDate(article.date))}</div>
            </article>`).join("") : `<p class="empty-state">Σύντομα θα προστεθούν κι άλλες μελέτες.</p>`}
        </div>
      </div>
    </section>
    ${archive.length ? `
      <section class="archive-section" aria-labelledby="archive-heading">
        <div class="section-heading"><h2 id="archive-heading">Περισσότερες μελέτες</h2></div>
        <div class="archive-grid">${archive.map(article => articleCard(article)).join("")}</div>
      </section>` : ""}`;
}

function renderArticle(slug) {
  const article = articles.find(item => item.slug === slug);
  if (!article) {
    document.title = `Η μελέτη δεν είναι διαθέσιμη · ${PUBLICATION_NAME}`;
    app.innerHTML = `<div class="empty-state"><strong>Η μελέτη δεν βρέθηκε.</strong>Δεν υπάρχει καταχώριση στο αρχείο με αυτήν τη διεύθυνση.</div>`;
    return;
  }

  const category = escapeHtml(article.category || "Χωρίς κατηγορία");
  const title = escapeHtml(article.title || "Χωρίς τίτλο");
  document.title = `${article.title || "Χωρίς τίτλο"} · ${PUBLICATION_NAME}`;
  const excerpt = escapeHtml(article.excerpt || "");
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
    <h1>${title}</h1>
    <div class="article-meta">
      <span class="article-meta__category">${category}</span>
      <span class="article-meta__separator" aria-hidden="true">✧</span>
      <time>${date}</time>
    </div>
    ${excerpt ? `<p class="article-deck">${excerpt}</p>` : ""}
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
  footer.textContent = `Τέλος μελέτης · ${PUBLICATION_NAME}`;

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
    const paths = Array.isArray(index) ? index : (index["μελέτες"] ?? index["άρθρα"] ?? index.articles);
    if (!Array.isArray(paths)) throw new Error("Το αρχείο καταλόγου πρέπει να περιέχει έναν κατάλογο μελετών.");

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
    app.innerHTML = `<div class="error-state"><strong>Δεν ήταν δυνατή η φόρτωση της έκδοσης.</strong><p>Ελέγξτε ότι το αρχείο <code>articles/index.json</code> και όλες οι μελέτες που αναφέρονται σε αυτό έχουν δημοσιευτεί.</p></div>`;
  }
}

window.addEventListener("hashchange", handleRoute);
initialize();
