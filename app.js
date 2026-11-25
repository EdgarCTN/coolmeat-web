(function () {
  var repo = (window.COOLMEAT || {}).repo || "";
  var btn = document.getElementById("descargar");
  var meta = document.getElementById("meta");
  var ver = document.getElementById("version");
  if (!repo || repo.indexOf("TU_USUARIO") === 0) {
    console.warn("CoolMeat: edita config.js y pon tu usuario/repositorio.");
    return;
  }
  // Enlace directo de respaldo, vale aunque la API falle.
  btn.href = "https://github.com/" + repo + "/releases/latest/download/coolmeat.apk";

  fetch("https://api.github.com/repos/" + repo + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rel) {
      var apk = (rel.assets || []).filter(function (a) { return /\.apk$/i.test(a.name); })[0];
      if (!apk) return;
      btn.href = apk.browser_download_url;
      var mb = (apk.size / 1048576).toFixed(1).replace(".", ",");
      var fecha = new Date(rel.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
      meta.textContent = "Versión " + rel.tag_name.replace(/^v/i, "") + ", " + mb + " MB, publicada el " + fecha + ".";
      ver.textContent = "Versión " + rel.tag_name.replace(/^v/i, "");
    })
    .catch(function () { /* se queda el texto por defecto */ });
})();
