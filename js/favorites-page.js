// ===== Favorites page: list saved videos =====

function renderFavorites() {
  const grid = document.getElementById("favGrid");
  const empty = document.getElementById("emptyState");
  const favIds = getFavorites();
  const favVideos = VIDEOS.filter(v => favIds.includes(v.id));

  if (favVideos.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = favVideos.map(videoCardHTML).join("");
  bindFavButtons(grid);

  // Re-render when a favorite is removed so the list stays in sync
  grid.querySelectorAll("[data-fav]").forEach(btn => {
    btn.addEventListener("click", () => {
      setTimeout(renderFavorites, 0);
    });
  });
}

document.addEventListener("DOMContentLoaded", renderFavorites);