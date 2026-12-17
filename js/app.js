/**
 * QCC Math OER Library — Interactive Catalog Application
 */
(function () {
  "use strict";

  const DATA = window.QCC_OER_DATA;
  if (!DATA || !Array.isArray(DATA.books)) {
    console.error("QCC_OER_DATA not found. Check data/books.js.");
    return;
  }

  const books = DATA.books;
  const { escapeHtml, copyToClipboard, openModal } = window.QCC_SITE;
  const MOTIFS = window.QCC_OER_MOTIFS || {};

  // The course menu's value for books that aren't tied to a course (courses = [])
  const GENERAL = "general";
  const isGeneral = (book) => book.courses.length === 0;

  const state = {
    search: "",
    category: "all",
    origin: "all",
    course: null,
    view: "grid"
  };

  // DOM References
  const el = {
    statBooks: document.getElementById("stat-books"),
    statCourses: document.getElementById("stat-courses"),
    statFaculty: document.getElementById("stat-faculty"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    courseSelect: document.getElementById("course-select"),
    categoryPills: document.getElementById("category-pills"),
    sourceSelect: document.getElementById("source-select"),
    viewGridBtn: document.getElementById("view-grid-btn"),
    viewTableBtn: document.getElementById("view-table-btn"),
    resultsCount: document.getElementById("results-count"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    catalogContainer: document.getElementById("catalog-container"),
    bookModal: document.getElementById("book-modal"),
    modalContent: document.getElementById("modal-content")
  };

  /* ---------- Mathematical SVG Book Covers (drawings are in js/motifs.js) ---------- */
  function getMotifSvg(motif, accent) {
    const draw = MOTIFS[motif] || MOTIFS["geometry-lattice"];
    return draw ? draw(accent) : "";
  }

  function renderCoverSvg(book) {
    const bg = (book.palette && book.palette.bg) || "#0B2545";
    const accent = (book.palette && book.palette.accent) || "#D4A353";
    const ink = (book.palette && book.palette.ink) || "#FFFFFF";
    const primaryCourse = escapeHtml(book.courses[0] || "GENERAL");
    // QCC faculty books carry the college name; every other book shows its own publisher
    const coverSource = escapeHtml(book.origin === "qcc-faculty" ? "QCC · CUNY OER" : book.repository || "Open Textbook");
    const shortTitle = escapeHtml(book.shortTitle || book.title).slice(0, 22);
    const firstAuthor = escapeHtml(
      book.authors.length > 1 ? `${book.authors[0]} et al.` : book.authors[0] || "QCC Faculty"
    ).slice(0, 30);

    return `
      <svg viewBox="0 0 180 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Book cover for ${escapeHtml(book.title)}">
        <rect width="180" height="240" fill="${bg}"/>
        <!-- Spine shading -->
        <rect x="0" y="0" width="12" height="240" fill="#000000" fill-opacity="0.22"/>
        <line x1="12" y1="0" x2="12" y2="240" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1"/>
        <!-- Top accent bar -->
        <rect x="24" y="20" width="38" height="3" rx="1.5" fill="${accent}"/>
        <text x="24" y="42" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" letter-spacing="0.8">${primaryCourse}</text>
        <text x="24" y="68" fill="${ink}" font-family="Newsreader, Georgia, serif" font-size="16" font-weight="700">${shortTitle}</text>
        <text x="24" y="86" fill="${ink}" fill-opacity="0.72" font-family="Inter, sans-serif" font-size="9.5">${coverSource}</text>
        <!-- Mathematical motif -->
        ${getMotifSvg(book.motif, accent)}
        <!-- Footer author -->
        <line x1="24" y1="202" x2="156" y2="202" stroke="${ink}" stroke-opacity="0.18" stroke-width="1"/>
        <text x="24" y="220" fill="${ink}" fill-opacity="0.85" font-family="Inter, sans-serif" font-size="9.5" font-weight="500">${firstAuthor}</text>
      </svg>
    `;
  }

  /* ---------- Filtering & Sorting ---------- */
  function getFilteredBooks() {
    const query = state.search.trim().toLowerCase();

    return books
      .filter((book) => {
        if (state.course === GENERAL) {
          if (!isGeneral(book)) return false;
        } else if (state.course) {
          const hasCourse = book.courses.some(
            (c) => c.toLowerCase() === state.course.toLowerCase()
          );
          if (!hasCourse) return false;
        }

        if (state.category !== "all" && book.category !== state.category) {
          return false;
        }

        if (state.origin === "qcc-faculty" && book.origin !== "qcc-faculty") {
          return false;
        }
        if (state.origin === "openstax" && book.origin !== "openstax") {
          return false;
        }
        if (state.origin === "community" && book.origin !== "community") {
          return false;
        }
        if (state.origin === "workbook" && book.resourceType !== "workbook") {
          return false;
        }

        if (query) {
          const haystack = [
            book.title,
            book.subtitle,
            isGeneral(book) ? GENERAL : book.courses.join(" "),
            book.courseNames.join(" "),
            book.authors.join(" "),
            book.description,
            book.topics.join(" "),
            book.repository,
            book.license
          ]
            .join(" ")
            .toLowerCase();

          // Match every space-separated term
          const terms = query.split(/\s+/).filter(Boolean);
          if (!terms.every((t) => haystack.includes(t))) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => (a.courseSort || 999) - (b.courseSort || 999));
  }

  /* ---------- Renderers ---------- */
  function renderStats() {
    const uniqueCourses = new Set();
    let facultyCount = 0;

    books.forEach((b) => {
      b.courses.forEach((c) => uniqueCourses.add(c));
      if (b.origin === "qcc-faculty") facultyCount += 1;
    });

    el.statBooks.textContent = String(books.length);
    el.statCourses.textContent = String(uniqueCourses.size);
    el.statFaculty.textContent = String(facultyCount);
  }

  // Course menu, grouped the way `pathways` groups them in data/books.toml
  function renderCourses() {
    const names = {};
    books.forEach((b) => b.courses.forEach((c, i) => (names[c] = names[c] || b.courseNames[i] || "")));

    el.courseSelect.innerHTML =
      `<option value="">All Courses</option>` +
      DATA.pathways
        .map((pathway) => {
          const options = pathway.courses
            .filter((course) => course in names)
            .map((course) => `<option value="${escapeHtml(course)}">${escapeHtml(course)} ${escapeHtml(names[course])}</option>`)
            .join("");
          return `<optgroup label="${escapeHtml(pathway.label)}">${options}</optgroup>`;
        })
        .join("") +
      (books.some(isGeneral) ? `<option value="${GENERAL}">Not tied to a course</option>` : "");
    el.courseSelect.value = state.course || "";
  }

  function renderCategories() {
    const counts = { all: books.length };
    books.forEach((b) => {
      counts[b.category] = (counts[b.category] || 0) + 1;
    });

    el.categoryPills.innerHTML = DATA.categories
      .map((cat) => {
        const active = state.category === cat.id;
        return `
          <button
            type="button"
            class="cat-pill${active ? " active" : ""}"
            data-category="${escapeHtml(cat.id)}"
            aria-pressed="${active}"
          >
            ${escapeHtml(cat.label)}<span class="pill-count">${counts[cat.id] || 0}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderCourseBadge(courseCode) {
    const isCs = /^CS-/i.test(courseCode);
    return `<span class="course-badge${isCs ? " cs" : ""}">${escapeHtml(courseCode)}</span>`;
  }

  function renderCourseBadges(book) {
    return isGeneral(book)
      ? `<span class="course-badge general">General</span>`
      : book.courses.map(renderCourseBadge).join(" ");
  }

  // "2nd Edition · 2019", but just "2021 Edition" when the year is already there
  function editionAndYear(book) {
    return book.edition.includes(book.year) ? book.edition : `${book.edition} · ${book.year}`;
  }

  function getOriginMeta(book) {
    if (book.origin === "openstax") {
      return { cls: "openstax", label: "OpenStax" };
    }
    if (book.origin === "community") {
      return { cls: "community", label: "Open OER" };
    }
    return { cls: "qcc", label: "QCC Faculty" };
  }

  function renderGridView(list) {
    return `
      <div class="books-grid">
        ${list
          .map((book) => {
            const courseBadges = renderCourseBadges(book);
            const originMeta = getOriginMeta(book);

            const topicTags = book.topics
              .slice(0, 3)
              .map((t) => `<span class="topic-tag">${escapeHtml(t)}</span>`)
              .join("");

            return `
              <article class="book-card" data-book-id="${escapeHtml(book.id)}">
                <div class="book-card-top">
                  <div class="book-cover-wrap" data-open-book="${escapeHtml(book.id)}" title="View full details">
                    ${renderCoverSvg(book)}
                  </div>
                  <div class="book-header-meta">
                    <div class="book-badges">
                      ${courseBadges}
                      <span class="origin-badge ${originMeta.cls}">${originMeta.label}</span>
                    </div>
                    <h3 class="book-title">
                      <button type="button" data-open-book="${escapeHtml(book.id)}">
                        ${escapeHtml(book.title)}
                      </button>
                    </h3>
                    <p class="book-authors">${escapeHtml(book.authors.join(", "))}</p>
                    <span class="book-year">${escapeHtml(editionAndYear(book))}</span>
                  </div>
                </div>

                <div class="book-card-body">
                  <p class="book-desc">${escapeHtml(book.description)}</p>
                  <div class="book-tags">${topicTags}</div>
                </div>

                <div class="book-card-footer">
                  <span class="license-pill" title="Open license">${escapeHtml(book.license)}</span>
                  <div class="card-actions">
                    <button type="button" class="btn btn-outline btn-sm" data-open-book="${escapeHtml(book.id)}">
                      Details
                    </button>
                    <a
                      class="btn btn-primary btn-sm"
                      href="${escapeHtml(book.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Access Book ↗
                    </a>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderTableView(list) {
    return `
      <div class="books-table-wrap">
        <table class="books-table">
          <thead>
            <tr>
              <th>Course(s)</th>
              <th>Title &amp; Repository</th>
              <th>Author(s)</th>
              <th>License</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map((book) => {
                const badges = renderCourseBadges(book);
                return `
                  <tr>
                    <td><div class="book-badges">${badges}</div></td>
                    <td>
                      <button type="button" class="table-title-btn" data-open-book="${escapeHtml(book.id)}">
                        ${escapeHtml(book.title)}
                      </button>
                      <span class="table-sub">${escapeHtml(book.repository)} · ${escapeHtml(book.year)}</span>
                    </td>
                    <td>${escapeHtml(book.authors.join(", "))}</td>
                    <td><span class="license-pill">${escapeHtml(book.license)}</span></td>
                    <td>
                      <div class="card-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-open-book="${escapeHtml(book.id)}">
                          Details
                        </button>
                        <a
                          class="btn btn-primary btn-sm"
                          href="${escapeHtml(book.url)}"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open ↗
                        </a>
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCatalog() {
    const filtered = getFilteredBooks();
    const hasActiveFilters = Boolean(
      state.search.trim() ||
        state.category !== "all" ||
        state.origin !== "all" ||
        state.course
    );

    const category = DATA.categories.find((c) => c.id === state.category);
    const note = state.course === GENERAL ? " not tied to a course" : state.course ? ` for ${state.course}` : state.category !== "all" && category ? ` in ${category.label}` : "";
    el.resultsCount.textContent = `Showing ${filtered.length} of ${books.length} OER resources${note}`;
    el.clearFiltersBtn.hidden = !hasActiveFilters;
    el.searchClear.hidden = !state.search;

    if (filtered.length === 0) {
      el.catalogContainer.innerHTML = `
        <div class="empty-state">
          <h3>No matching OER books found</h3>
          <p>Try clearing your filters or searching by a QCC course code like <code>MA-119</code>, <code>MA-441</code>, <code>CS-100</code>, or <code>CS-203</code>.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-btn">Show All OER Books</button>
        </div>
      `;
      const emptyBtn = document.getElementById("empty-reset-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
      return;
    }

    el.catalogContainer.innerHTML =
      state.view === "table"
        ? renderTableView(filtered)
        : renderGridView(filtered);
  }

  function renderAll() {
    renderStats();
    renderCourses();
    renderCategories();
    renderCatalog();
  }

  /* ---------- Licenses ---------- */
  // "CC BY-NC-SA 4.0" -> its page on creativecommons.org
  function licenseUrl(license) {
    const m = license.match(/^CC (BY[A-Z-]*) ([\d.]+)(?: ([A-Z]{2}))?$/);
    return m ? `https://creativecommons.org/licenses/${m.slice(1).filter(Boolean).join("/").toLowerCase()}/` : "";
  }

  function licenseNote(book) {
    const type = (book.license.match(/^(CC BY[A-Z-]*|Public Domain)/) || [])[0];
    return book.licenseNote || (DATA.licenseNotes || {})[type] || "";
  }

  /* ---------- Book Detail Modal ---------- */
  // "G. Michael Guy" -> "Guy, G. M."
  function apaName(name) {
    const parts = name.replace(/"[^"]*"\s*/g, "").split(/\s+/);
    const last = parts.pop();
    return `${last}, ${parts.map((p) => p[0] + ".").join(" ")}`;
  }

  function buildApaCitation(book) {
    const names = book.authors.map(apaName);
    const authors = names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names[names.length - 1]}` : names[0];
    const ordinal = (book.edition.match(/^\d+(st|nd|rd|th)/) || [])[0];
    const title = book.title.replace(/ \((2e|\d\w\w Edition)\)$/, "");
    const host = book.authors.includes(book.repository) ? "" : ` ${book.repository}.`;
    return `${authors} (${book.year}). ${title}${ordinal ? ` (${ordinal} ed.)` : ""}.${host} ${book.url}`;
  }

  function buildBibtexCitation(book) {
    const key = book.id.replace(/[^a-zA-Z0-9]/g, "") + book.year;
    return `@book{${key},
  title     = {${book.title}},
  author    = {${book.authors.join(" and ")}},
  year      = {${book.year}},
  edition   = {${book.edition}},
  publisher = {${book.repository}},
  url       = {${book.url}},
  note      = {Open Educational Resource (${book.license}) used at Queensborough Community College, CUNY}
}`;
  }

  function openBookModal(bookId) {
    const book = books.find((b) => b.id === bookId);
    if (!book) return;

    const apa = buildApaCitation(book);
    const bibtex = buildBibtexCitation(book);

    const courseBadges = renderCourseBadges(book);
    const originMeta = getOriginMeta(book);

    const formatTags = book.formats
      .map((f) => `<span class="topic-tag">${escapeHtml(f)}</span>`)
      .join("");

    const topicTags = book.topics
      .map((t) => `<span class="topic-tag">${escapeHtml(t)}</span>`)
      .join("");

    const secondaryBtn = book.secondaryUrl
      ? `<a class="btn btn-outline" href="${escapeHtml(book.secondaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(book.secondaryLabel || "Repository")} ↗</a>`
      : "";

    el.modalContent.innerHTML = `
      <div class="modal-book-hero">
        <div class="modal-cover">${renderCoverSvg(book)}</div>
        <div>
          <div class="book-badges">
            ${courseBadges}
            <span class="origin-badge ${originMeta.cls}">
              ${escapeHtml(book.affiliation)}
            </span>
          </div>
          <h2 id="modal-title">${escapeHtml(book.title)}</h2>
          <p class="book-authors">${escapeHtml(book.authors.join(", "))}</p>
          <p style="margin: 10px 0 0; font-size: 0.92rem; color: var(--ink-secondary);">
            ${escapeHtml(book.description)}
          </p>
        </div>
      </div>

      <div class="modal-meta-grid">
        <div class="modal-meta-item">
          <span>QCC Course Alignment</span>
          <strong>${
            isGeneral(book)
              ? "General resource, not tied to a course"
              : `${escapeHtml(book.courses.join(", "))} — ${escapeHtml(book.courseNames.join(" / "))}`
          }</strong>
        </div>
        <div class="modal-meta-item">
          <span>Repository / Host</span>
          <strong>${escapeHtml(book.repository)}</strong>
        </div>
        <div class="modal-meta-item">
          <span>Edition &amp; Year</span>
          <strong>${escapeHtml(editionAndYear(book))}</strong>
        </div>
        <div class="modal-meta-item">
          <span>Open License</span>
          <strong>${
            licenseUrl(book.license)
              ? `<a href="${licenseUrl(book.license)}" target="_blank" rel="noopener noreferrer">${escapeHtml(book.license)}</a>`
              : escapeHtml(book.license)
          }</strong>
          <p>${escapeHtml(licenseNote(book))}</p>
        </div>
      </div>

      <h3 class="modal-section-title">Key Topics Covered</h3>
      <div class="book-tags">${topicTags}</div>

      <h3 class="modal-section-title">Available Formats</h3>
      <div class="book-tags">${formatTags}</div>

      <h3 class="modal-section-title">Citation (APA)</h3>
      <div class="citation-box">${escapeHtml(apa)}</div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="copy-apa-btn">Copy APA Citation</button>
        <button type="button" class="btn btn-outline btn-sm" id="copy-bib-btn">Copy BibTeX</button>
      </div>

      <div class="modal-footer-actions">
        <a class="btn btn-primary" href="${escapeHtml(book.url)}" target="_blank" rel="noopener noreferrer">
          Access Free Textbook ↗
        </a>
        ${secondaryBtn}
      </div>
    `;

    document.getElementById("copy-apa-btn").addEventListener("click", () => {
      copyToClipboard(apa, "APA citation copied to clipboard.");
    });
    document.getElementById("copy-bib-btn").addEventListener("click", () => {
      copyToClipboard(bibtex, "BibTeX citation copied to clipboard.");
    });

    openModal(el.bookModal, document.getElementById("modal-close"));
  }

  /* ---------- Reset Filters ---------- */
  function resetFilters() {
    state.search = "";
    state.category = "all";
    state.origin = "all";
    state.course = null;
    el.searchInput.value = "";
    el.sourceSelect.value = "all";
    setHash("");
    renderAll();
  }

  /* ---------- Links to one course or one subject ---------- */
  // index.html#course=MA-119 and index.html#category=calculus open with that filter on.
  // index.html#course=general shows the books that aren't tied to a course.
  function setHash(hash) {
    history.replaceState(null, "", hash ? `#${hash}` : location.href.split("#")[0]);
  }

  function readHash() {
    const [key, value] = location.hash.slice(1).split("=");
    if (key === "course" && (value || "").toLowerCase() === GENERAL && books.some(isGeneral)) {
      state.course = GENERAL;
      state.category = "all";
    } else if (key === "course" && books.some((b) => b.courses.includes((value || "").toUpperCase()))) {
      state.course = value.toUpperCase();
      state.category = "all";
    } else if (key === "category" && DATA.categories.some((c) => c.id === value)) {
      state.category = value;
      state.course = null;
    } else {
      return false;
    }
    return true;
  }

  /* ---------- Event Wiring ---------- */
  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  el.searchClear.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    el.searchInput.focus();
    renderCatalog();
  });

  // Choosing a course clears the subject, and the other way round, so the two never cancel out.
  el.courseSelect.addEventListener("change", (e) => {
    state.course = e.target.value || null;
    state.category = "all";
    setHash(state.course ? `course=${state.course}` : "");
    renderCategories();
    renderCatalog();
  });

  el.categoryPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".cat-pill");
    if (!pill) return;
    state.category = pill.dataset.category;
    state.course = null;
    el.courseSelect.value = "";
    setHash(state.category === "all" ? "" : `category=${state.category}`);
    renderCategories();
    renderCatalog();
    const current = el.categoryPills.querySelector(".active");
    if (current) current.focus({ preventScroll: true });
  });

  el.sourceSelect.addEventListener("change", (e) => {
    state.origin = e.target.value;
    renderCatalog();
  });

  el.viewGridBtn.addEventListener("click", () => {
    state.view = "grid";
    el.viewGridBtn.classList.add("active");
    el.viewGridBtn.setAttribute("aria-pressed", "true");
    el.viewTableBtn.classList.remove("active");
    el.viewTableBtn.setAttribute("aria-pressed", "false");
    renderCatalog();
  });

  el.viewTableBtn.addEventListener("click", () => {
    state.view = "table";
    el.viewTableBtn.classList.add("active");
    el.viewTableBtn.setAttribute("aria-pressed", "true");
    el.viewGridBtn.classList.remove("active");
    el.viewGridBtn.setAttribute("aria-pressed", "false");
    renderCatalog();
  });

  el.clearFiltersBtn.addEventListener("click", resetFilters);

  el.catalogContainer.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-book]");
    if (!trigger) return;
    openBookModal(trigger.dataset.openBook);
  });

  window.addEventListener("hashchange", () => {
    if (readHash()) renderAll();
  });

  // Initialize
  readHash();
  renderAll();
})();
