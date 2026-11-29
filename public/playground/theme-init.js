(() => {
  try {
    const valid = ["osaka-jade", "jade-citadel", "jade-scroll", "shades-of-jade"];
    const saved = localStorage.getItem("vael-theme");
    const theme = saved && valid.indexOf(saved) !== -1 ? saved : "osaka-jade";
    const mode = theme === "jade-scroll" ? "light" : "dark";
    document.documentElement.dataset.vaelTheme = theme;
    document.documentElement.dataset.theme = mode;
    localStorage.setItem("starlight-theme", mode);
  } catch {
    // Ignore storage access errors in restricted contexts
  }
})();
