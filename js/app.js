// ===== Home page logic =====

function videoCardHTML(video) {
  const fav = isFavorite(video.id);
  return `
    <article class="video-card">
      <a href="watch.html?id=${video.id}" class="thumb" style="background:${video.color}">
        <span aria-hidden="true">${video.emoji}</span>
        <span class="duration">${video.duration}</span>
      </a>
      <div class="video-info">
        <h3>${video.title}</h3>
        <p>${video.description}</p>
        <div class="card-actions">
          <span class="tag">${video.category} · Ages ${video.age}</span>
          <button class="btn btn-small btn-fav ${fav ? "active" : ""}"
                  data-fav="${video.id}" aria-pressed="${fav}">
            ${fav ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      </div>
    </article>`;
}

function bindFavButtons(container) {
  container.querySelectorAll("[data-fav]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.fav);
      const nowFav = toggleFavorite(id);
      btn.classList.toggle("active", nowFav);
      btn.setAttribute("aria-pressed", nowFav);
      btn.textContent = nowFav ? "★ Saved" : "☆ Save";
    });
  });
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(cat => `
    <a href="videos.html?category=${encodeURIComponent(cat.name)}" class="category-card"
       style="border-bottom-color:${cat.color}">
      <div class="cat-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
    </a>`).join("");
}

function renderFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  const featured = VIDEOS.slice(0, 6);
  grid.innerHTML = featured.map(videoCardHTML).join("");
  bindFavButtons(grid);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderFeatured();
});