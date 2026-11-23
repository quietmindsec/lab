// lab.js — funciones compartidas del laboratorio.
// Las marcas están guardadas en base64 para que no se vean con un vistazo
// al código. Se decodifican solo al usarse.
const _B64 = {
  entrada: "RkxBR3tzcWxpX2xvZ2luX2J5cGFzc30=",
  clave: "RkxBR3tjbGF2ZV9kZWJpbF9hZG1pbn0=",
  busqueda: "RkxBR3t4c3NfcmVmbGVqYWRvfQ==",
  muro: "RkxBR3t4c3NfYWxtYWNlbmFkb30=",
  bio: "RkxBR3tpbnllY2Npb25faHRtbH0=",
  perfil: "RkxBR3tpZG9yX3BlcmZpbF9hamVub30=",
  panel: "RkxBR3tjb29raWVfYWRtaW59",
  restringida: "RkxBR3tqd3Rfc2luX2Zpcm1hfQ==",
  foto: "RkxBR3tzdWJpZGFfaHRtbH0=",
  archivos: "RkxBR3t0cmF2ZXJzYWxfcGFzc3dkfQ==",
  tablon: "RkxBR3t4c3NfZG9tX2hhc2h9",
  robots: "RkxBR3tyb2JvdHNfdHh0fQ==",
  respaldo: "RkxBR3tiYWNrdXBfb2N1bHRvfQ==",
  fuente: "RkxBR3tlbl9lbF9jb2RpZ299"
};
const F = {};
for (const k in _B64) { try { F[k] = atob(_B64[k]); } catch (e) { F[k] = ""; } }
const FLAGS = Object.values(F);
const TOTAL_FLAGS = FLAGS.length;

function flagsGuardadas() {
  try { return JSON.parse(localStorage.getItem("lab_flags") || "[]"); }
  catch (e) { return []; }
}

function guardarFlag(f) {
  const lista = flagsGuardadas();
  if (lista.indexOf(f) === -1) {
    lista.push(f);
    localStorage.setItem("lab_flags", JSON.stringify(lista));
  }
  return lista;
}

// Muestra la marca conseguida y la guarda en el marcador.
function revelarFlag(flag) {
  const lista = guardarFlag(flag);
  const banner = document.getElementById("flag-banner");
  if (banner) {
    banner.style.display = "block";
    banner.innerHTML = "<strong>Marca conseguida</strong><br><code>" + flag + "</code>";
    banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  actualizarContador();
  return lista.length;
}

function actualizarContador() {
  const n = flagsGuardadas().length;
  document.querySelectorAll("[data-flag-count]").forEach(function (el) {
    el.textContent = n + " / " + TOTAL_FLAGS;
  });
  const bar = document.getElementById("flag-bar");
  if (bar) { bar.style.width = Math.round(n / TOTAL_FLAGS * 100) + "%"; }
}

// Detecta si un texto trae código que se ejecutaría en la página.
function detectarEjecucion(texto, flag) {
  if (/<\s*(script|img|svg|iframe|body|video|audio|input|details|select|math|form|object|embed)[^>]*\bon\w+\s*=|<\s*script[\s>]|javascript\s*:/i.test(texto)) {
    setTimeout(function () { revelarFlag(flag); }, 350);
    return true;
  }
  return false;
}

// Si un código inyectado ejecuta alert(), también cuenta.
(function () {
  const alertaOriginal = window.alert.bind(window);
  window.alert = function (mensaje) {
    if (window.__flagEjecucion) { revelarFlag(window.__flagEjecucion); }
    alertaOriginal(mensaje);
  };
})();

// Canjear una marca encontrada (por ejemplo en un archivo del sitio).
function canjearFlag(valor) {
  const v = (valor || "").trim();
  const msg = document.getElementById("canje-msg");
  if (FLAGS.indexOf(v) !== -1) {
    const ya = flagsGuardadas().indexOf(v) !== -1;
    revelarFlag(v);
    if (msg) { msg.textContent = ya ? "Esa marca ya la tenías." : "Marca válida. Sumada al marcador."; }
    return true;
  }
  if (msg) { msg.textContent = "Esa marca no es válida."; }
  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  actualizarContador();
  // Sesión normal por defecto.
  if (!document.cookie.split(";").some(function (c) { return c.trim().indexOf("rol=") === 0; })) {
    document.cookie = "rol=usuario; path=/; max-age=86400";
  }
  const formCanje = document.getElementById("canje-form");
  if (formCanje) {
    formCanje.addEventListener("submit", function (e) {
      e.preventDefault();
      canjearFlag(document.getElementById("canje-input").value);
    });
  }
  const btnReset = document.getElementById("reset-flags");
  if (btnReset) {
    btnReset.addEventListener("click", function () {
      localStorage.removeItem("lab_flags");
      localStorage.removeItem("lab_muro");
      localStorage.removeItem("lab_bio");
      actualizarContador();
      const banner = document.getElementById("flag-banner");
      if (banner) { banner.style.display = "none"; }
      const msg = document.getElementById("canje-msg");
      if (msg) { msg.textContent = "Marcador reiniciado."; }
    });
  }
});
