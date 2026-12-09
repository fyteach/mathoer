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

  // Mutable runtime copy so faculty can live-preview newly added books
  const books = DATA.books.slice();

  const state = {
    search: "",
    category: "all",
    origin: "all",
    course: null,
    sort: "course-asc",
    view: "grid"
  };

  // DOM References
  const el = {
    statBooks: document.getElementById("stat-books"),
    statCourses: document.getElementById("stat-courses"),
    statFaculty: document.getElementById("stat-faculty"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    pathwaysGrid: document.getElementById("pathways-grid"),
    pathwayReset: document.getElementById("pathway-reset"),
    categoryPills: document.getElementById("category-pills"),
    originFilters: document.getElementById("origin-filters"),
    sortSelect: document.getElementById("sort-select"),
    viewGridBtn: document.getElementById("view-grid-btn"),
    viewTableBtn: document.getElementById("view-table-btn"),
    resultsCount: document.getElementById("results-count"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    catalogContainer: document.getElementById("catalog-container"),
    bookModal: document.getElementById("book-modal"),
    modalContent: document.getElementById("modal-content"),
    suggestModal: document.getElementById("suggest-modal"),
    suggestBtn: document.getElementById("suggest-btn"),
    facultySuggestBtn: document.getElementById("faculty-suggest-btn"),
    suggestForm: document.getElementById("suggest-form"),
    jsonOutputWrap: document.getElementById("json-output-wrap"),
    jsonOutput: document.getElementById("json-output"),
    copyJsonBtn: document.getElementById("copy-json-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    navLinks: document.getElementById("nav-links"),
    toast: document.getElementById("toast")
  };

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2800);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Could not copy automatically — please select and copy.");
    }
    document.body.removeChild(area);
  }

  /* ---------- Bespoke Mathematical SVG Book Covers ---------- */
  function getMotifSvg(motif, accent) {
    switch (motif) {
      case "parabola":
        return `
          <line x1="26" y1="168" x2="154" y2="168" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
          <line x1="90" y1="108" x2="90" y2="188" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
          <path d="M 38 116 Q 90 218 142 116" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="90" cy="167" r="3.2" fill="${accent}"/>
        `;
      case "exponential":
        return `
          <line x1="26" y1="176" x2="154" y2="176" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
          <line x1="56" y1="106" x2="56" y2="188" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
          <path d="M 28 173 C 74 172, 108 162, 138 106" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M 56 176 C 72 146, 98 128, 150 120" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="4 3"/>
        `;
      case "trig-wave":
        return `
          <circle cx="56" cy="148" r="24" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.5"/>
          <line x1="56" y1="148" x2="73" y2="131" stroke="${accent}" stroke-width="1.8"/>
          <path d="M 86 148 Q 100 116 114 148 T 142 148 T 164 148" fill="none" stroke="${accent}" stroke-width="2.3" stroke-linecap="round"/>
          <line x1="26" y1="148" x2="164" y2="148" stroke="${accent}" stroke-opacity="0.25" stroke-width="1"/>
        `;
      case "integral":
        return `
          <path d="M 34 166 C 60 112, 106 118, 146 140 L 146 176 L 34 176 Z" fill="${accent}" fill-opacity="0.16"/>
          <path d="M 26 172 C 56 108, 106 114, 152 142" fill="none" stroke="${accent}" stroke-width="2.3" stroke-linecap="round"/>
          <line x1="24" y1="176" x2="156" y2="176" stroke="${accent}" stroke-opacity="0.4" stroke-width="1"/>
          <line x1="58" y1="138" x2="58" y2="176" stroke="${accent}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 2"/>
          <line x1="120" y1="127" x2="120" y2="176" stroke="${accent}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 2"/>
        `;
      case "surface-mesh":
        return `
          <path d="M 32 152 Q 90 114 148 152" fill="none" stroke="${accent}" stroke-width="2"/>
          <path d="M 32 164 Q 90 126 148 164" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.5"/>
          <path d="M 32 176 Q 90 138 148 176" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.2"/>
          <path d="M 52 138 Q 90 178 128 138" fill="none" stroke="${accent}" stroke-opacity="0.7" stroke-width="1.4"/>
          <path d="M 68 128 Q 90 162 112 128" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.2"/>
        `;
      case "slope-field":
        return `
          <g stroke="${accent}" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round">
            <line x1="36" y1="126" x2="46" y2="120"/><line x1="66" y1="126" x2="76" y2="122"/><line x1="96" y1="126" x2="106" y2="128"/><line x1="126" y1="126" x2="136" y2="133"/>
            <line x1="36" y1="148" x2="46" y2="142"/><line x1="66" y1="148" x2="76" y2="144"/><line x1="96" y1="148" x2="106" y2="150"/><line x1="126" y1="148" x2="136" y2="155"/>
            <line x1="36" y1="170" x2="46" y2="164"/><line x1="66" y1="170" x2="76" y2="166"/><line x1="96" y1="170" x2="106" y2="172"/><line x1="126" y1="170" x2="136" y2="177"/>
          </g>
          <path d="M 30 164 C 62 134, 100 130, 148 164" fill="none" stroke="${accent}" stroke-width="2.4"/>
        `;
      case "matrix-vectors":
        return `
          <path d="M 48 118 H 38 V 176 H 48" fill="none" stroke="${accent}" stroke-width="2"/>
          <path d="M 132 118 H 142 V 176 H 132" fill="none" stroke="${accent}" stroke-width="2"/>
          <circle cx="66" cy="134" r="3" fill="${accent}"/><circle cx="90" cy="134" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="114" cy="134" r="3" fill="${accent}" fill-opacity="0.45"/>
          <circle cx="66" cy="148" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="90" cy="148" r="3" fill="${accent}"/><circle cx="114" cy="148" r="3" fill="${accent}" fill-opacity="0.45"/>
          <circle cx="66" cy="162" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="90" cy="162" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="114" cy="162" r="3" fill="${accent}"/>
        `;
      case "discrete-graph":
        return `
          <g stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5">
            <line x1="48" y1="132" x2="90" y2="118"/><line x1="90" y1="118" x2="134" y2="134"/>
            <line x1="48" y1="132" x2="64" y2="170"/><line x1="90" y1="118" x2="114" y2="168"/>
            <line x1="64" y1="170" x2="114" y2="168"/><line x1="134" y1="134" x2="114" y2="168"/>
            <line x1="48" y1="132" x2="114" y2="168"/>
          </g>
          <circle cx="48" cy="132" r="5" fill="${accent}"/><circle cx="90" cy="118" r="5" fill="${accent}"/>
          <circle cx="134" cy="134" r="5" fill="${accent}"/><circle cx="64" cy="170" r="5" fill="${accent}"/>
          <circle cx="114" cy="168" r="5" fill="${accent}"/>
        `;
      case "bell-curve":
        return `
          <path d="M 28 174 C 54 174, 68 118, 90 118 C 112 118, 126 174, 152 174 Z" fill="${accent}" fill-opacity="0.18"/>
          <path d="M 28 174 C 54 174, 68 118, 90 118 C 112 118, 126 174, 152 174" fill="none" stroke="${accent}" stroke-width="2.4"/>
          <line x1="90" y1="114" x2="90" y2="178" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 2"/>
          <line x1="24" y1="174" x2="156" y2="174" stroke="${accent}" stroke-opacity="0.4" stroke-width="1"/>
        `;
      case "code-brackets":
        return `
          <path d="M 56 124 L 38 146 L 56 168" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 124 124 L 142 146 L 124 168" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="98" y1="120" x2="82" y2="172" stroke="${accent}" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>
          <line x1="34" y1="184" x2="92" y2="184" stroke="${accent}" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
          <line x1="102" y1="184" x2="146" y2="184" stroke="${accent}" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round"/>
        `;
      case "database-tables":
        return `
          <ellipse cx="90" cy="122" rx="40" ry="11" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.8"/>
          <path d="M 50 122 V 168 C 50 174, 130 174, 130 168 V 122" fill="none" stroke="${accent}" stroke-width="1.8"/>
          <path d="M 50 138 C 50 144, 130 144, 130 138" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.4"/>
          <path d="M 50 153 C 50 159, 130 159, 130 153" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.4"/>
        `;
      case "binary-circuit":
        return `
          <rect x="64" y="124" width="52" height="44" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"/>
          <text x="90" y="150" text-anchor="middle" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">0101</text>
          <g stroke="${accent}" stroke-opacity="0.65" stroke-width="1.5" stroke-linecap="round">
            <line x1="34" y1="136" x2="64" y2="136"/><line x1="34" y1="156" x2="64" y2="156"/>
            <line x1="116" y1="136" x2="146" y2="136"/><line x1="116" y1="156" x2="146" y2="156"/>
            <line x1="80" y1="108" x2="80" y2="124"/><line x1="100" y1="108" x2="100" y2="124"/>
            <line x1="80" y1="168" x2="80" y2="184"/><line x1="100" y1="168" x2="100" y2="184"/>
          </g>
          <circle cx="34" cy="136" r="2.6" fill="${accent}"/><circle cx="146" cy="156" r="2.6" fill="${accent}"/>
        `;
      case "binary-tree":
        return `
          <g stroke="${accent}" stroke-opacity="0.6" stroke-width="1.6">
            <line x1="90" y1="120" x2="58" y2="146"/><line x1="90" y1="120" x2="122" y2="146"/>
            <line x1="58" y1="146" x2="42" y2="174"/><line x1="58" y1="146" x2="74" y2="174"/>
            <line x1="122" y1="146" x2="106" y2="174"/><line x1="122" y1="146" x2="138" y2="174"/>
          </g>
          <circle cx="90" cy="120" r="5.5" fill="${accent}"/>
          <circle cx="58" cy="146" r="5" fill="${accent}"/><circle cx="122" cy="146" r="5" fill="${accent}"/>
          <circle cx="42" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/><circle cx="74" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/>
          <circle cx="106" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/><circle cx="138" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/>
        `;
      case "geometry-lattice":
      default:
        return `
          <polygon points="90,114 134,138 118,176 62,176 46,138" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"/>
          <polygon points="90,126 120,144 108,170 72,170 60,144" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2"/>
          <circle cx="90" cy="148" r="3" fill="${accent}"/>
        `;
    }
  }

  function renderCoverSvg(book) {
    const bg = (book.palette && book.palette.bg) || "#0B2545";
    const accent = (book.palette && book.palette.accent) || "#D4A353";
    const ink = (book.palette && book.palette.ink) || "#FFFFFF";
    const primaryCourse = escapeHtml(book.courses[0] || "MATH");
    const shortTitle = escapeHtml(book.shortTitle || book.title).slice(0, 22);
    const firstAuthor = escapeHtml(
      book.authors.length > 1 ? `${book.authors[0]} et al.` : book.authors[0] || "QCC Faculty"
    ).slice(0, 24);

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
        <text x="24" y="86" fill="${ink}" fill-opacity="0.72" font-family="Inter, sans-serif" font-size="9.5">QCC · CUNY OER</text>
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
        if (state.course) {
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
            book.courses.join(" "),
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
      .sort((a, b) => {
        if (state.sort === "year-desc") {
          return (b.year || 0) - (a.year || 0) || a.courseSort - b.courseSort;
        }
        if (state.sort === "title-asc") {
          return a.title.localeCompare(b.title);
        }
        return (a.courseSort || 999) - (b.courseSort || 999);
      });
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

  function renderPathways() {
    el.pathwaysGrid.innerHTML = DATA.pathways
      .map((pathway) => {
        const chipsHtml = pathway.courses
          .map((course, idx) => {
            const isActive = state.course === course;
            const arrow =
              pathway.id === "stem" && idx < pathway.courses.length - 1
                ? `<span class="course-arrow" aria-hidden="true">→</span>`
                : "";
            return `<button type="button" class="course-chip${isActive ? " active" : ""}" data-course="${escapeHtml(course)}" aria-pressed="${isActive}">${escapeHtml(course)}</button>${arrow}`;
          })
          .join("");

        return `
          <div class="pathway-card">
            <h3 class="pathway-title">${escapeHtml(pathway.label)}</h3>
            <p class="pathway-desc">${escapeHtml(pathway.description)}</p>
            <div class="course-chips">${chipsHtml}</div>
          </div>
        `;
      })
      .join("");

    el.pathwayReset.hidden = !state.course;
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
            role="tab"
            aria-selected="${active}"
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
            const courseBadges = book.courses.map(renderCourseBadge).join("");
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
                    <span class="book-year">${escapeHtml(book.edition)} · ${escapeHtml(book.year)}</span>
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
                const badges = book.courses.map(renderCourseBadge).join(" ");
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

    const courseNote = state.course ? ` for ${state.course}` : "";
    el.resultsCount.textContent = `Showing ${filtered.length} of ${books.length} OER resources${courseNote}`;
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
    renderPathways();
    renderCategories();
    renderCatalog();
  }

  /* ---------- Book Detail Modal ---------- */
  function buildApaCitation(book) {
    const authorStr = book.authors.join(", ");
    return `${authorStr} (${book.year}). ${book.title} (${book.edition}). ${book.repository}. ${book.url}`;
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

    const courseBadges = book.courses.map(renderCourseBadge).join("");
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
          <strong>${escapeHtml(book.courses.join(", "))} — ${escapeHtml(book.courseNames.join(" / "))}</strong>
        </div>
        <div class="modal-meta-item">
          <span>Repository / Host</span>
          <strong>${escapeHtml(book.repository)}</strong>
        </div>
        <div class="modal-meta-item">
          <span>Edition &amp; Year</span>
          <strong>${escapeHtml(book.edition)} (${escapeHtml(book.year)})</strong>
        </div>
        <div class="modal-meta-item">
          <span>Open License</span>
          <strong>${escapeHtml(book.license)}</strong>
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

    el.bookModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- Reset Filters ---------- */
  function resetFilters() {
    state.search = "";
    state.category = "all";
    state.origin = "all";
    state.course = null;
    el.searchInput.value = "";

    el.originFilters.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.origin === "all");
    });

    renderAll();
  }

  /* ---------- Theme Management ---------- */
  function initTheme() {
    const saved = localStorage.getItem("qcc-oer-theme");
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("qcc-oer-theme", next);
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

  document.querySelectorAll("[data-quick-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const course = btn.dataset.quickCourse;
      state.course = state.course === course ? null : course;
      renderPathways();
      renderCatalog();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  el.pathwaysGrid.addEventListener("click", (e) => {
    const chip = e.target.closest(".course-chip");
    if (!chip) return;
    const course = chip.dataset.course;
    state.course = state.course === course ? null : course;
    renderPathways();
    renderCatalog();
  });

  el.pathwayReset.addEventListener("click", () => {
    state.course = null;
    renderPathways();
    renderCatalog();
  });

  el.categoryPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".cat-pill");
    if (!pill) return;
    state.category = pill.dataset.category;
    renderCategories();
    renderCatalog();
  });

  el.originFilters.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    state.origin = chip.dataset.origin;
    el.originFilters.querySelectorAll(".filter-chip").forEach((b) => {
      b.classList.toggle("active", b === chip);
    });
    renderCatalog();
  });

  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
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

  // Modal close handlers
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el.bookModal.hidden) closeModal(el.bookModal);
      if (!el.suggestModal.hidden) closeModal(el.suggestModal);
    }
  });

  // Suggest / Add OER modal
  function openSuggestModal() {
    el.suggestModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("f-title").focus();
  }

  el.suggestBtn.addEventListener("click", openSuggestModal);
  el.facultySuggestBtn.addEventListener("click", openSuggestModal);

  el.suggestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = new FormData(el.suggestForm);
    const title = String(form.get("title") || "").trim();
    const rawCourses = String(form.get("courses") || "")
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    const authors = String(form.get("authors") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const year = Number(form.get("year")) || new Date().getFullYear();
    const category = String(form.get("category") || "algebra");
    const license = String(form.get("license") || "CC BY-NC-SA 4.0");
    const url = String(form.get("url") || "").trim();
    const description = String(form.get("description") || "").trim();

    const firstCourse = rawCourses[0] || "";
    const firstNumMatch = firstCourse.match(/\d+/);
    const isCsCourse = /^CS-/i.test(firstCourse) || category.startsWith("cs-");
    const courseSort = firstNumMatch
      ? (isCsCourse ? 1000 : 0) + Number(firstNumMatch[0])
      : isCsCourse
        ? 1500
        : 500;

    const newBook = {
      id: title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") + "-" + year,
      title,
      shortTitle: title.slice(0, 22),
      subtitle: "Faculty-Submitted OER",
      courses: rawCourses.length ? rawCourses : [isCsCourse ? "CS-OER" : "MA-OER"],
      courseSort,
      courseNames: [isCsCourse ? "QCC Computer Science Course" : "QCC Mathematics Course"],
      authors: authors.length ? authors : ["QCC Faculty"],
      affiliation: "QCC Faculty",
      origin: "qcc-faculty",
      resourceType: "textbook",
      category,
      year,
      edition: "OER Edition",
      license,
      formats: ["Web", "PDF"],
      repository: "CUNY Academic Works",
      url,
      description,
      topics: ["Open Educational Resource", firstCourse || (isCsCourse ? "Computer Science" : "Mathematics")],
      motif: isCsCourse ? "code-brackets" : "parabola",
      palette: isCsCourse
        ? { bg: "#0F3D3E", accent: "#6EE7B7", ink: "#F8FAFC" }
        : { bg: "#0B2545", accent: "#D4A353", ink: "#FFFFFF" }
    };

    // Add live to current session preview
    books.push(newBook);
    renderAll();

    const snippet = JSON.stringify(newBook, null, 2);
    el.jsonOutput.textContent = snippet;
    el.jsonOutputWrap.hidden = false;
    showToast("Entry generated & added to your live preview!");
  });

  el.copyJsonBtn.addEventListener("click", () => {
    copyToClipboard(el.jsonOutput.textContent, "Catalog JSON entry copied!");
  });

  // Theme & mobile navigation
  el.themeToggle.addEventListener("click", toggleTheme);

  el.mobileMenuToggle.addEventListener("click", () => {
    const isOpen = el.navLinks.classList.toggle("open");
    el.mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  el.navLinks.addEventListener("click", () => {
    el.navLinks.classList.remove("open");
    el.mobileMenuToggle.setAttribute("aria-expanded", "false");
  });

  // Initialize
  initTheme();
  renderAll();
})();
