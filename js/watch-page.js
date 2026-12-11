// ===== Watch page: show one video with an embedded player =====

function getVideoIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function renderWatch() {
  const area = document.getElementById("watchArea");
  const id = getVideoIdFromURL();
  const video = VIDEOS.find(v => v.id === id);

  if (!video) {
    area.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <p>Sorry, we could not find that video.</p>
        <a href="videos.html" class="btn btn-primary">Back to all videos</a>
      </div>`;
    return;
  }

  const others = VIDEOS.filter(v => v.id !== id).slice(0, 6);
  const fav = isFavorite(video.id);

  area.innerHTML = `
    <div class="watch-main">
      <div class="player-wrap">
        <iframe
          src="https://www.youtube-nocookie.com/embed/${video.youtubeId}"
          title="${video.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>
      </div>
      <div class="watch-info">
        <h1>${video.emoji} ${video.title}</h1>
        <p>${video.description}</p>
        <p><span class="tag">${video.category}</span> &nbsp; Ages ${video.age} &nbsp; · &nbsp; ${video.duration}</p>
        <div class="actions">
          <button class="btn btn-fav ${fav ? "active" : ""}" id="watchFav" aria-pressed="${fav}">
            ${fav ? "★ Saved" : "☆ Save to Favorites"}
          </button>
          <a href="videos.html" class="btn btn-small" style="background:#eee;color:#333">← Back</a>
        </div>
      </div>
    </div>
    <aside>
      <h2 class="section-title" style="font-size:1.4rem">Watch Next</h2>
      <div class="side-list">
        ${others.map(v => `
          <a href="watch.html?id=${v.id}" class="side-item">
            <div class="side-thumb" style="background:${v.color}">${v.emoji}</div>
            <div>
              <h4>${v.title}</h4>
              <span>${v.category} · ${v.duration}</span>
            </div>
          </a>`).join("")}
      </div>
    </aside>`;

  const favBtn = document.getElementById("watchFav");
  favBtn.addEventListener("click", () => {
    const nowFav = toggleFavorite(video.id);
    favBtn.classList.toggle("active", nowFav);
    favBtn.setAttribute("aria-pressed", nowFav);
    favBtn.textContent = nowFav ? "★ Saved" : "☆ Save to Favorites";
  });
}

document.addEventListener("DOMContentLoaded", renderWatch);