(() => {
  try {
    const valid = ["shades-of-jade", "osaka-jade", "jade-citadel", "jade-scroll"];
    const v2 = localStorage.getItem("vael-theme-v2");
    let theme;
    if (v2 && valid.indexOf(v2) !== -1) {
      theme = v2;
    } else {
      const legacy = localStorage.getItem("vael-theme");
      theme = legacy === "jade-citadel" || legacy === "jade-scroll" ? legacy : "shades-of-jade";
    }
    const mode = theme === "jade-scroll" ? "light" : "dark";
    document.documentElement.dataset.vaelTheme = theme;
    document.documentElement.dataset.theme = mode;
    if (localStorage.getItem("starlight-theme") !== mode) {
      localStorage.setItem("starlight-theme", mode);
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
})();
