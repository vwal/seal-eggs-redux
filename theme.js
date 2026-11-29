(() => {
  const key = "sealegs-redux-theme";
  const query = window.matchMedia("(prefers-color-scheme: dark)");
  let selected;
  try { selected = localStorage.getItem(key); } catch {}
  function apply() {
    const dark = selected === "night" || (selected !== "day" && query.matches);
    document.documentElement.dataset.theme = dark ? "night" : "day";
    const control = document.getElementById("theme");
    if (control) {
      control.setAttribute("aria-checked", String(dark));
      control.querySelector("span").textContent = dark ? "Night" : "Day";
    }
  }
  apply();
  query.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    const control = document.getElementById("theme");
    control.hidden = false;
    control.addEventListener("click", () => {
      selected = document.documentElement.dataset.theme === "night" ? "day" : "night";
      try { localStorage.setItem(key, selected); } catch {}
      apply();
    });

    const projects = document.querySelector(".mast .projects");
    if (!projects) return;
    document.addEventListener("click", event => {
      if (projects.open && !projects.contains(event.target)) projects.open = false;
    });
    projects.addEventListener("focusout", event => {
      if (!projects.contains(event.relatedTarget)) projects.open = false;
    });
    projects.addEventListener("keydown", event => {
      if (event.key === "Escape" && projects.open) {
        projects.open = false;
        projects.querySelector("summary").focus();
      }
    });
  });
})();
