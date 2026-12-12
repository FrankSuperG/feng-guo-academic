import { highlightSearchTerm } from "./highlight-search-term.js";

const input = document.getElementById("bibsearch");
const filter = document.getElementById("publication-filter");
const empty = document.getElementById("bibsearch-empty");
const groups = document.querySelectorAll("ol.bibliography");

function filterItems() {
  const term = input.value.trim().toLowerCase();
  if (CSS.highlights) highlightSearchTerm({ search: term, selector: ".bibliography > li" });
  let count = 0;
  for (const group of groups) {
    let visible = false;
    for (const row of group.children) {
      const entry = row.querySelector("[data-status]");
      const matchesType =
        filter.value === "all" ||
        (filter.value === "papers" && ["published", "accepted"].includes(entry.dataset.status)) ||
        (filter.value === "preprints" && entry.hasAttribute("data-preprint")) ||
        (filter.value === "talks" && entry.dataset.status === "presentation");
      const doi = entry.querySelector('[itemprop="identifier"]')?.content || "";
      const text = entry.textContent.replace(/\s+/g, " ") + " " + doi;
      const match = matchesType && text.toLowerCase().includes(term);
      row.classList.toggle("unloaded", !match);
      if (match) {
        count++;
        visible = true;
      }
    }
    group.classList.toggle("unloaded", !visible);
    group.previousElementSibling?.classList.toggle("unloaded", !visible);
  }
  empty.hidden = count > 0;
}

// Existing #keyword links search, but a real fragment is a destination.
function applyFragment() {
  let hash = location.hash.slice(1);
  try {
    hash = decodeURIComponent(hash);
  } catch {
    // A literal percent sign is valid in a search.
  }
  const target = document.getElementById(hash);
  input.value = target ? "" : hash;
  filter.value = "all";
  filterItems();
  if (target?.matches("[data-status]")) target.scrollIntoView();
}

document.querySelector(".publication-tools").hidden = false;
input.addEventListener("input", filterItems);
filter.addEventListener("change", filterItems);
window.addEventListener("hashchange", applyFragment);
applyFragment();
