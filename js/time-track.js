(function () {
  const KEY = "hellogit_total_seconds";
  let startTime = Date.now();

  window.addEventListener("beforeunload", saveTime);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveTime();
    else startTime = Date.now();
  });

  function saveTime() {
    const now = Date.now();
    const diff = Math.floor((now - startTime) / 1000);
    const prev = parseInt(localStorage.getItem(KEY) || "0");
    localStorage.setItem(KEY, prev + diff);
    startTime = now;
  }
})();
