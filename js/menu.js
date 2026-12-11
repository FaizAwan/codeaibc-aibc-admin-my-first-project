// Menu and footer setup for pages that only need the basics.
// (The shared logic lives in storage.js; this file keeps the about page
// consistent with the other pages.)
document.addEventListener("DOMContentLoaded", () => {
  if (typeof updateFavCount === "function") updateFavCount();
});