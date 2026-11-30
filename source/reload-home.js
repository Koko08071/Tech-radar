(() => {
  const navigation = performance.getEntriesByType?.("navigation")[0];
  const reloaded = navigation ? navigation.type === "reload" : performance.navigation?.type === 1;
  if (!reloaded) return;

  history.scrollRestoration = "manual";
  const homepage = "/" + location.search;
  if (location.pathname !== "/") {
    location.replace(homepage);
    return;
  }

  if (location.hash) history.replaceState(history.state, "", homepage);
  window.addEventListener("pageshow", () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, { once: true });
})();
