(() => {
  const key = "evan-ou-theme";
  const media = matchMedia("(prefers-color-scheme: dark)");
  const button = document.getElementById("theme");
  let preference;
  try { preference = localStorage.getItem(key); } catch {}
  const render = () => {
    const theme = preference === "dark" || (!preference && media.matches) ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    button.setAttribute("aria-pressed", String(theme === "dark"));
  };
  button.addEventListener("click", () => {
    preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, preference); } catch {}
    render();
  });
  media.addEventListener("change", render);
  render();
  const clock = document.getElementById("clock");
  const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const tick = () => { const now = new Date(); clock.textContent = format.format(now) + " CST"; clock.dateTime = now.toISOString(); };
  tick(); setInterval(tick, 15000);
})();
