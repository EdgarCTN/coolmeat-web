(function () {
  var repo = (window.COOLMEAT || {}).repo || "";
  var $ = function (id) { return document.getElementById(id); };
  var downloads = document.querySelectorAll(".js-download");
  var metas = [$("meta"), $("meta-2")];
  var ver = $("version");
  var badge = $("badge-text");
  var notes = $("notas");
  var repoLink = $("repo-link");

  function setMeta(text) {
    metas.forEach(function (m) { if (m) m.textContent = text; });
  }
  function setHref(url) {
    Array.prototype.forEach.call(downloads, function (a) { a.href = url; });
  }

  // La curva se dibuja cuando entra en pantalla (una sola vez).
  var chart = document.querySelector("figure.chart");
  if (chart) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { chart.classList.add("in"); io.disconnect(); }
        });
      }, { threshold: 0.35 });
      io.observe(chart);
    } else {
      chart.classList.add("in");
    }
  }

  if (!repo || repo.indexOf("TU_USUARIO") === 0) {
    console.warn("CoolMeat: edita config.js y pon tu usuario/repositorio.");
    return;
  }

  var repoUrl = "https://github.com/" + repo;
  if (repoLink) repoLink.href = repoUrl;
  if (notes) { notes.href = repoUrl + "/releases/latest"; notes.hidden = false; }

  // Enlace directo de respaldo, vale aunque la API falle.
  setHref(repoUrl + "/releases/latest/download/coolmeat.apk");

  fetch("https://api.github.com/repos/" + repo + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rel) {
      var apk = (rel.assets || []).filter(function (a) { return /\.apk$/i.test(a.name); })[0];
      if (!apk) return;
      setHref(apk.browser_download_url);
      var v = String(rel.tag_name || "").replace(/^v/i, "");
      var mb = (apk.size / 1048576).toFixed(1).replace(".", ",");
      var fecha = new Date(rel.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
      setMeta("Versión " + v + ", " + mb + " MB, publicada el " + fecha + ".");
      if (ver) ver.textContent = "Versión " + v;
      if (badge) badge.textContent = "Versión " + v + " para Android";
      if (notes && rel.html_url) notes.href = rel.html_url;
    })
    .catch(function () { /* se queda el texto por defecto */ });
})();
