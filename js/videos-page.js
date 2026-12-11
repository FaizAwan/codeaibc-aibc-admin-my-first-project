// ===== All Videos page: search + category filter =====

let activeCategory = "All";
let searchText = "";

function getCategoryFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("category") || "All";
}

function renderFilterButtons() {
  const wrap = document.getElementById("filterButtons");
  const names = ["All", ...CATEGORIES.map(c => c.name)];
  wrap.innerHTML = names.map(name => `
    <button class="filter-btn ${name === activeCategory ? "active" : ""}" data-cat="${name}">
      ${name}
    </button>`).join("");

  wrap.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderFilterButtons();
      renderVideos();
    });
  });
}

function renderVideos() {
  const grid = document.getElementById("videoGrid");
  const countEl = document.getElementById("resultCount");

  const results = VIDEOS.filter(v => {
    const matchCat = activeCategory === "All" || v.category === activeCategory;
    const q = searchText.trim().toLowerCase();
    const matchText = !q ||
      v.title.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  countEl.textContent = `Showing ${results.length} video${results.length === 1 ? "" : "s"}`;

  if (results.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <p>No videos found. Try a different word! 🔍</p></div>`;
    return;
  }

  grid.innerHTML = results.map(videoCardHTML).join("");
  bindFavButtons(grid);
}

document.addEventListener("DOMContentLoaded", () => {
  activeCategory = getCategoryFromURL();
  renderFilterButtons();

  const search = document.getElementById("searchInput");
  search.addEventListener("input", e => {
    searchText = e.target.value;
    renderVideos();
  });

  renderVideos();
});