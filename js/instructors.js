/**
 * QCC Math OER Library — catalog entry helper on the For Instructors page
 */
(function () {
  "use strict";

  const { showToast, copyToClipboard, openModal } = window.QCC_SITE;
  const suggestForm = document.getElementById("suggest-form");
  const jsonOutput = document.getElementById("json-output");

  document.getElementById("faculty-suggest-btn").addEventListener("click", () => {
    openModal(document.getElementById("suggest-modal"), document.getElementById("f-title"));
  });

  suggestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = new FormData(suggestForm);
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

    jsonOutput.textContent = JSON.stringify(newBook, null, 2) + ",";
    const wrap = document.getElementById("json-output-wrap");
    wrap.hidden = false;
    wrap.scrollIntoView({ block: "nearest" });
    showToast("Entry generated.");
  });

  document.getElementById("copy-json-btn").addEventListener("click", () => {
    copyToClipboard(jsonOutput.textContent, "Catalog entry copied!");
  });
})();
