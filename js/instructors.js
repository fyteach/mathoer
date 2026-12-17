/**
 * QCC Math OER Library — catalog entry helper on the For Instructors page
 *
 * Turns the form into an entry for data/books.toml.
 */
(function () {
  "use strict";

  const DATA = window.QCC_OER_DATA || { books: [] };
  const { showToast, copyToClipboard, openModal } = window.QCC_SITE;
  const suggestForm = document.getElementById("suggest-form");
  const entryOutput = document.getElementById("entry-output");
  const coursesInput = document.getElementById("f-courses");
  const namesInput = document.getElementById("f-course-names");
  const noCourseBox = document.getElementById("f-no-course");
  const sourceSelect = document.getElementById("f-source");
  const hostInput = document.getElementById("f-host");

  // What the site shows for each source. An Open Community book shows its own host.
  const SOURCES = {
    "qcc-faculty": { host: "CUNY Academic Works", affiliation: "QCC Faculty", edition: "OER Edition" },
    "openstax": { host: "OpenStax", affiliation: "OpenStax (Adopted at QCC)", edition: "OpenStax Edition" },
    "community": { host: "", affiliation: "", edition: "OER Edition" }
  };

  // Course names already in the catalog, so nobody has to type them again
  const knownNames = {};
  DATA.books.forEach((b) => b.courses.forEach((c, i) => (knownNames[c] = knownNames[c] || b.courseNames[i])));

  const clean = (value) => String(value || "").replace(/\s+/g, " ").trim();
  const splitList = (value) => String(value || "").split(",").map(clean);

  // "ma 441" and "MA441" both become "MA-441"
  function courseCodes() {
    const codes = splitList(coursesInput.value)
      .filter(Boolean)
      .map((c) => c.toUpperCase().replace(/^([A-Z]+)[\s-]*(\d)/, "$1-$2"));
    return [...new Set(codes)];
  }

  /* ---------- Filling in what is already known ---------- */
  let filledNames = "";
  coursesInput.addEventListener("change", () => {
    namesInput.setCustomValidity("");
    if (namesInput.value.trim() && namesInput.value !== filledNames) return;
    const names = courseCodes().map((c) => knownNames[c] || "");
    filledNames = names.some(Boolean) ? names.join(", ") : "";
    namesInput.value = filledNames;
  });
  namesInput.addEventListener("input", () => namesInput.setCustomValidity(""));

  // With no course, there is nothing to ask about courses
  function showCourseFields() {
    const none = noCourseBox.checked;
    coursesInput.disabled = none;
    namesInput.disabled = none;
    document.getElementById("f-course-names-row").hidden = none;
  }
  noCourseBox.addEventListener("change", showCourseFields);
  showCourseFields();

  sourceSelect.addEventListener("change", () => {
    const hosts = Object.values(SOURCES).map((s) => s.host);
    if (hosts.includes(hostInput.value.trim())) hostInput.value = SOURCES[sourceSelect.value].host;
  });

  /* ---------- Writing the entry ---------- */
  function toml(value) {
    if (Array.isArray(value)) return `[${value.map(toml).join(", ")}]`;
    if (typeof value === "object") {
      return `{ ${Object.entries(value).map(([k, v]) => `${k} = ${toml(v)}`).join(", ")} }`;
    }
    return JSON.stringify(value).replace(/\u007f/g, "\\u007f");
  }

  // The cover fits 22 characters, so stop at the last whole word
  function coverTitle(title) {
    const main = title.split(": ")[0];
    if (main.length <= 22) return main;
    return main.slice(0, 23).replace(/\s+\S*$/, "").slice(0, 22);
  }

  function slug(text) {
    return (
      text
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "book"
    );
  }

  document.getElementById("faculty-suggest-btn").addEventListener("click", () => {
    openModal(document.getElementById("suggest-modal"), document.getElementById("f-title"));
  });

  suggestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = new FormData(suggestForm);
    const general = noCourseBox.checked;
    const courses = general ? [] : courseCodes();
    const courseNames = general ? [] : splitList(form.get("courseNames"));

    if (courseNames.length !== courses.length || !courseNames.every(Boolean)) {
      namesInput.setCustomValidity(
        courses.length === 1
          ? "Give one name for this course, without commas."
          : `Give one name for each of the ${courses.length} courses, in the same order, with commas between them.`
      );
      namesInput.reportValidity();
      return;
    }

    const title = clean(form.get("title"));
    const year = Number(form.get("year"));
    const category = String(form.get("category"));
    const license = String(form.get("license"));
    const origin = String(form.get("source"));
    const host = clean(form.get("host"));
    const url = clean(form.get("url"));

    const subject = suggestForm.elements.category.selectedOptions[0].text;
    const isCs = general ? category.startsWith("cs-") : courses[0].startsWith("CS-");
    const courseNumber = general ? 0 : Number((courses[0].match(/\d+/) || [500])[0]);

    const newBook = {
      id: `${slug(title)}-${year}`,
      title,
      shortTitle: coverTitle(title),
      subtitle: clean(title.split(": ").slice(1).join(": ")) || courseNames[0] || subject,
      courses,
      courseSort: (isCs ? 1000 : 0) + courseNumber,
      courseNames,
      authors: splitList(form.get("authors")).filter(Boolean),
      affiliation: SOURCES[origin].affiliation || host,
      origin,
      resourceType: "textbook",
      category,
      year,
      edition: SOURCES[origin].edition,
      license,
      formats: /\.pdf$/i.test(url) ? ["PDF"] : ["Web", "PDF"],
      repository: host,
      url,
      description: clean(form.get("description")),
      topics: general ? [subject] : courseNames,
      motif: isCs ? "code-brackets" : "parabola",
      palette: isCs
        ? { bg: "#0F3D3E", accent: "#6EE7B7", ink: "#F8FAFC" }
        : { bg: "#0B2545", accent: "#D4A353", ink: "#FFFFFF" }
    };

    // build.py puts books with no course after all the others
    if (general) {
      delete newBook.courseSort;
      delete newBook.courseNames;
    }

    // OpenStax has its own rule about AI, so the usual license sentence doesn't fit
    if (origin === "openstax") {
      const use = license.includes("-NC") ? "for noncommercial use" : "for any purpose";
      newBook.licenseNote = `Free to customize ${use}. OpenStax asks for permission before its books go into AI tools.`;
    }

    // The form doesn't ask for these, so whoever adds the book should look at them
    const guesses = {
      shortTitle: "title on the cover, up to 22 characters",
      resourceType: '"textbook" or "workbook"',
      edition: "as the book gives it",
      formats: "keep only the ones it has",
      topics: "replace with a few topics from the book",
      motif: "cover drawing, names are in js/motifs.js"
    };

    entryOutput.textContent =
      "[[books]]\n" +
      Object.entries(newBook)
        .map(([key, value]) => `${key} = ${toml(value)}${guesses[key] ? `  # check: ${guesses[key]}` : ""}`)
        .join("\n") +
      "\n";

    const wrap = document.getElementById("entry-output-wrap");
    wrap.hidden = false;
    wrap.scrollIntoView({ block: "nearest" });
    showToast("Entry generated.");
  });

  document.getElementById("copy-entry-btn").addEventListener("click", () => {
    copyToClipboard(entryOutput.textContent, "Catalog entry copied!");
  });
})();
