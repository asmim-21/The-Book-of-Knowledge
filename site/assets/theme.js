// Applies the saved theme. Loaded in <head> without defer, so the page never flashes the wrong colours.
(() => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
  } catch { /* storage is blocked: follow the system theme */ }
})();
