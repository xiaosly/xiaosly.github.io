(() => {
  const homepage = "https://xiaosly.github.io";
  const endpoint = "https://xiao-homepage-analytics.tiledmarch32.chatgpt.site/collect";
  if (location.origin !== homepage || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;

  const page = location.pathname.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  function count(kind, path) {
    fetch(endpoint, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
      body: kind + " " + path,
    }).catch(() => {});
  }

  let counted = false;
  function countVisiblePage() {
    if (counted || document.prerendering || document.visibilityState !== "visible") return;
    counted = true;
    count("view", page);
  }

  document.addEventListener("visibilitychange", countVisiblePage);
  document.addEventListener("prerenderingchange", countVisiblePage);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) counted = false;
    countVisiblePage();
  });
  countVisiblePage();

  function countPaperLink(event) {
    const link = event.target.closest?.("a[data-paper-source]");
    if (link) count("source", "/papers/" + link.dataset.paperSource + "/");
  }

  document.addEventListener("click", countPaperLink, { capture: true });
  document.addEventListener("auxclick", (event) => {
    if (event.button === 1) countPaperLink(event);
  }, { capture: true });
})();
