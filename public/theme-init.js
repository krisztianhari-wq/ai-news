/* sadrobot theme: set data-theme before first paint (localStorage "sadrobot-theme" = light|dark; otherwise system). */
(function () {
  try {
    var v = localStorage.getItem("sadrobot-theme");
    if (v === "light" || v === "dark") document.documentElement.dataset.theme = v;
  } catch (e) {}
})();
