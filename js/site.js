/**
 * QCC Math OER Library — shared by every page: theme, messages, copying, dialogs
 */
window.QCC_SITE = (function () {
  "use strict";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Messages and copying ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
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
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    showToast(ok ? successMsg : "Could not copy automatically. Please select and copy.");
  }

  /* ---------- Dialogs ---------- */
  let openEl = null;
  let returnFocusTo = null;

  function openModal(modalEl, focusEl) {
    returnFocusTo = document.activeElement;
    openEl = modalEl;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    focusEl.focus();
  }

  function closeModal() {
    if (!openEl) return;
    openEl.hidden = true;
    openEl = null;
    document.body.style.overflow = "";
    if (returnFocusTo) returnFocusTo.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    if (!openEl) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") {
      // Keep the keyboard inside the open dialog
      const items = [...openEl.querySelectorAll("a[href], button, input, select, textarea, [tabindex='0']")].filter((x) => x.offsetParent);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- "Last updated" in the footer (the date is in data/books.toml) ---------- */
  const lastUpdated = window.QCC_OER_DATA && window.QCC_OER_DATA.lastUpdated;
  const lastUpdatedEl = document.getElementById("last-updated");
  if (lastUpdated && lastUpdatedEl) {
    lastUpdatedEl.textContent = `Last updated: ${lastUpdated}`;
    lastUpdatedEl.hidden = false;
  }

  /* ---------- Light and dark (the first choice is made in each page's <head>) ---------- */
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("qcc-oer-theme", next);
    } catch {
      /* Storage may be blocked in private windows */
    }
  });

  return { escapeHtml, showToast, copyToClipboard, openModal };
})();
