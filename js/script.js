"use strict";

/* ==========================================================================
   CONFIGURACIÓN DE MICROSOFT FORMS  (lo único que debes editar)
   --------------------------------------------------------------------------
   FORMULARIO_URL: enlace normal del formulario (se usa si no hay prellenado).
   PLANTILLA_PRELLENADA: enlace obtenido en Forms con "Obtener vínculo
   prellenado", donde reemplazas la respuesta de ejemplo de cada pregunta por
   los marcadores {{FAMILIA}} y {{CURSO}}. Ver instrucciones en la guía.
   ========================================================================== */
const FORMULARIO_URL = "https://forms.cloud.microsoft/r/9tfQtHKDPf?origin=lprLink";
const PLANTILLA_PRELLENADA = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=gcPCyy4vk02R0VBskxas50ZeROJSTWBKsg9kREqmb9NURFBKMVQ2MjBNOENHQkJZN1paS0tQSk8yUy4u&r63e46f31551f4a009a974c6dac7d2adf={{FAMILIA}}&rfea2ffa9f2114526a20b9cf637aeeb17={{CURSO}}";

/* ==========================================================================
   DATOS: cada familia con su tema, iconos y cursos (fuente única)
   iconos[0] = icono central, iconos[1..4] = satélites flotantes
   ========================================================================== */
const FAMILIAS = [
  {
    id: "contabilidad", nombre: "CONTABILIDAD Y FINANZAS", corto: "Contabilidad y Finanzas",
    titulo: "CONSTRUYE TU FUTURO FINANCIERO",
    iconos: ["i-moneda", "i-calc", "i-grafico", "i-doc", "i-escudo"],
    cursos: [
      "ANÁLISIS DEL SISTEMA DE ADMINISTRACIÓN DEL RIESGO Y LAVADO DE ACTIVOS Y FINANCIACIÓN DEL TERRORISMO - SARLAFT",
      "ANÁLISIS FINANCIERO",
      "ANÁLISIS FINANCIERO EMPRESARIAL",
      "BLOCKCHAIN EN CRIPTOMONEDAS",
      "ELABORACIÓN DE PRESUPUESTOS EMPRESARIALES",
      "EVALUACIÓN SOLICITUDES FINANCIERAS BAJO LA NORMATIVIDAD SARLAFT"
    ]
  },
  {
    id: "gestion", nombre: "GESTIÓN ORGANIZACIONAL", corto: "Gestión Organizacional",
    titulo: "DESARROLLA TU TALENTO Y LIDERA NUEVAS OPORTUNIDADES",
    iconos: ["i-equipo", "i-org", "i-idea", "i-chat", "i-birrete"],
    cursos: [
      "ADMINISTRACIÓN DE RECURSOS HUMANOS",
      "ATENCIÓN AL CLIENTE POR MEDIOS TECNOLÓGICOS",
      "COMUNICACIÓN EN EQUIPOS DE TRABAJO",
      "CREATIVIDAD PARA LA SOLUCIÓN DE CONFLICTOS LABORALES",
      "DESARROLLO DE LA INTELIGENCIA EMOCIONAL EN LO PERSONAL Y LABORAL",
      "EMPRENDIMIENTO DIGITAL",
      "ÉTICA EN LO PERSONAL Y LABORAL",
      "FORMACIÓN DE LÍDERES CON TALENTO, INTEGRALES Y COMPETITIVOS",
      "PLANEACIÓN PARA PROCESOS ADMINISTRATIVOS",
      "RECLUTAMIENTO DE TALENTO HUMANO MEDIANTE REDES SOCIALES",
      "SERVICIO AL CLIENTE"
    ]
  },
  {
    id: "mercadeo", nombre: "MERCADEO Y LOGÍSTICA", corto: "Mercadeo y Logística",
    titulo: "TRANSFORMA TUS IDEAS EN OPORTUNIDADES DE NEGOCIO",
    iconos: ["i-mega", "i-carrito", "i-camion", "i-caja", "i-grafico"],
    cursos: [
      "ADMINISTRACIÓN Y CONTROL DE INVENTARIOS",
      "ANALÍTICA DE DATOS PARA PROCESOS LOGÍSTICOS",
      "APROPIACIÓN DE REQUERIMIENTOS LOGÍSTICOS EN EL E-COMMERCE",
      "CARACTERIZACIÓN DE AUDIENCIA PARA CAMPAÑAS DIGITALES",
      "CÓDIGOS QR PARA ESTRATEGIA DE VENTAS",
      "DESARROLLO DE UN MODELO DE PLANEACIÓN ESTRATÉGICA DE NEGOCIOS ELECTRÓNICOS",
      "DESARROLLO DE PROPUESTAS COMERCIALES EN MARKETING DIGITAL",
      "ENFOQUE Y TENDENCIAS DE LOS NEGOCIOS ELECTRÓNICOS",
      "MARKETING DIGITAL",
      "MARKETING PARA PYMES EN REDES SOCIALES",
      "PLANEACIÓN DE CONTENIDOS DIGITALES BASADOS EN STORYTELLING",
      "PLANEACIÓN ESTRATÉGICA DEL MERCADEO INTERNACIONAL"
    ]
  },
  {
    id: "ofimatica", nombre: "OFIMÁTICA", corto: "Ofimática",
    titulo: "DOMINA LA TECNOLOGÍA Y POTENCIA TUS HABILIDADES",
    iconos: ["i-monitor", "i-hoja", "i-nube", "i-doc", "i-grafico"],
    cursos: [
      "ADMINISTRACIÓN DE SERVICIOS MICROSOFT 365 Y HERRAMIENTAS DE PRODUCTIVIDAD PARA LAS ORGANIZACIONES 4.0",
      "EXCEL AVANZADO: GESTIÓN ESTRATÉGICA DE INFORMACIÓN",
      "MANEJO DE SUITE MICROSOFT 365 EN ENTORNOS EMPRESARIALES",
      "MANEJO DE DATOS CON MICROSOFT EXCEL EN ENTORNOS ORGANIZACIONALES",
      "MANEJO DE HERRAMIENTAS MICROSOFT OFFICE 2016: EXCEL",
      "MANEJO DE HERRAMIENTAS OFIMÁTICAS PARA LA PRODUCTIVIDAD DIGITAL",
      "USO DE EXCEL Y ACCESS PARA EL DESARROLLO DE APLICACIONES ADMINISTRATIVAS EMPRESARIALES"
    ]
  },
  {
    id: "salud", nombre: "SALUD", corto: "Salud",
    titulo: "APRENDE A CUIDAR Y CONTRIBUIR AL BIENESTAR DE LOS DEMÁS",
    iconos: ["i-salud", "i-cruz", "i-escudo", "i-equipo", "i-idea"],
    cursos: [
      "ABORDAJE DE PERSONAS EN RIESGO DE CONSUMO DE SUSTANCIAS PSICOACTIVAS",
      "ACCIONES BÁSICAS PARA LA ATENCIÓN DE UNA PERSONA CON AFECTACIÓN DE LA SALUD",
      "ACCIONES DE PREVENCIÓN EN SALUD MENTAL",
      "ACCIONES DE PREVENCIÓN Y MANEJO DE LA VIOLENCIA DE GÉNERO",
      "ATENCIÓN CON ENFOQUE PSICOSOCIAL A VÍCTIMAS DE CONFLICTO ARMADO",
      "ATENCIÓN EN SALUD CON PERTINENCIA ÉTNICA",
      "ATENCIÓN INTEGRAL DE URGENCIAS A VÍCTIMAS DE ATAQUE CON AGENTES QUÍMICOS",
      "ATENCIÓN INTEGRAL EN SALUD A LAS VÍCTIMAS DE VIOLENCIAS SEXUALES",
      "DESARROLLO DE COMPETENCIAS DIGITALES EN EL TALENTO HUMANO EN SALUD",
      "EMBALSAMAMIENTO DE PERSONAS FALLECIDAS",
      "GESTIÓN DE PROCESOS CON PERSONAS FALLECIDAS NO IDENTIFICADAS E IDENTIFICADAS NO RECLAMADAS EN CEMENTERIOS",
      "HUMANIZACIÓN DE LA ATENCIÓN EN SALUD",
      "MANEJO DE PRIMEROS AUXILIOS",
      "PRIMEROS AUXILIOS PSICOLÓGICOS"
    ]
  }
];

/* Colores de cada tarjeta de la pantalla 1 (acento y sombra) */
const COLORES = {
  contabilidad: ["#10b981", "#064e3b"], gestion: ["#1e88e5", "#0b3a66"],
  mercadeo: ["#ff7a1a", "#3b1d6e"], ofimatica: ["#1d6bff", "#04255c"], salud: ["#19c3a0", "#0a5c58"]
};

/* ========================= ESTADO ========================= */
let familiaSeleccionada = null;   // objeto de FAMILIAS
let cursoSeleccionado = null;     // texto exacto del curso

/* ========================= UTILIDADES ========================= */
const $ = (s) => document.querySelector(s);
const icono = (id) => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const p1 = $("#pantalla-1"), p2 = $("#pantalla-2");
const input = $("#curso-input"), lista = $("#curso-lista"), combo = $("#combo");
const btn = $("#btn-inscribir"), resumen = $("#resumen");

/* Logo de respaldo si falta assets/sena-logo.png */
document.querySelectorAll(".logo-img").forEach((img) => {
  const falla = () => document.body.classList.add("sin-logo");
  img.addEventListener("error", falla);
  if (img.complete && img.naturalWidth === 0) falla();
});

/* ========================= PANTALLA 1 ========================= */
function renderTarjetas() {
  $("#tarjetas").innerHTML = FAMILIAS.map((f, n) => `
    <li><button type="button" class="tarjeta" data-id="${f.id}" aria-pressed="false"
        style="--n:${n};--a:${COLORES[f.id][0]};--b:${COLORES[f.id][1]}">
      <span class="disco">${icono(f.iconos[0])}</span>
      <span class="t-nombre">${f.corto}</span>
      <span class="t-n">${f.cursos.length} cursos</span>
    </button></li>`).join("");
}

$("#tarjetas").addEventListener("click", (e) => {
  const t = e.target.closest(".tarjeta");
  if (!t) return;
  document.querySelectorAll(".tarjeta").forEach((x) => x.setAttribute("aria-pressed", x === t));
  const familia = FAMILIAS.find((f) => f.id === t.dataset.id);
  setTimeout(() => abrirFamilia(familia), 380);   // deja ver el indicador de selección
});

/* ========================= NAVEGACIÓN ========================= */
function mostrar(pantalla) {
  [p1, p2].forEach((p) => {
    const activa = p === pantalla;
    p.classList.toggle("activa", activa);
    p.setAttribute("aria-hidden", String(!activa));
    p.inert = !activa;
  });
}

function abrirFamilia(familia) {
  familiaSeleccionada = familia;          // se conserva durante todo el proceso
  limpiarCurso();                          // al cambiar de familia se limpia el curso anterior
  document.body.dataset.tema = familia.id;
  $("#f-nombre").textContent = familia.nombre;
  $("#f-titulo").textContent = familia.titulo;
  $("#ilustracion").innerHTML = familia.iconos.map((id, i) => i === 0 ? icono(id) : `<span class="sat">${icono(id)}</span>`).join("");
  history.pushState({ pantalla: 2 }, "");
  mostrar(p2);
  $("#btn-volver").focus({ preventScroll: true });
}

function volverAAreas() {
  familiaSeleccionada = null;
  limpiarCurso();
  cerrarLista();
  document.querySelectorAll(".tarjeta").forEach((x) => x.setAttribute("aria-pressed", "false"));
  mostrar(p1);
}

$("#btn-volver").addEventListener("click", () => {
  history.state && history.state.pantalla === 2 ? history.back() : volverAAreas();
});
window.addEventListener("popstate", volverAAreas);   // botón "atrás" del celular

/* ========================= SELECTOR DE CURSOS ========================= */
let indiceActivo = -1;

function pintarLista(filtro = "") {
  const q = normalizar(filtro.trim());
  const items = familiaSeleccionada.cursos.filter((c) => normalizar(c).includes(q));
  lista.innerHTML = items.length
    ? items.map((c, i) => `<li role="option" id="op-${i}" data-curso="${c.replace(/"/g, "&quot;")}" aria-selected="${c === cursoSeleccionado}">${c}</li>`).join("")
    : `<li class="vacio" role="presentation">No hay cursos que coincidan</li>`;
  indiceActivo = -1;
}

function abrirLista() {
  if (!familiaSeleccionada) return;
  pintarLista(cursoSeleccionado ? "" : input.value);
  lista.hidden = false;
  combo.classList.add("abierto");
  input.setAttribute("aria-expanded", "true");
}
function cerrarLista() {
  lista.hidden = true;
  combo.classList.remove("abierto");
  input.setAttribute("aria-expanded", "false");
}

function elegirCurso(curso) {
  cursoSeleccionado = curso;
  input.value = curso;
  resumen.textContent = `${familiaSeleccionada.nombre}  ·  ${curso}`;
  cerrarLista();
  actualizarBoton();
}

function limpiarCurso() {
  cursoSeleccionado = null;
  input.value = "";
  resumen.textContent = "";
  actualizarBoton();
}

input.addEventListener("focus", abrirLista);
input.addEventListener("click", abrirLista);
input.addEventListener("input", () => {            // al escribir, la selección anterior deja de ser válida
  cursoSeleccionado = null;
  resumen.textContent = "";
  actualizarBoton();
  pintarLista(input.value);
  lista.hidden = false;
  combo.classList.add("abierto");
});
lista.addEventListener("pointerdown", (e) => e.preventDefault());   // evita perder el foco antes del clic
lista.addEventListener("click", (e) => {
  const li = e.target.closest("li[data-curso]");
  if (li) elegirCurso(li.dataset.curso);
});
document.addEventListener("pointerdown", (e) => { if (!combo.contains(e.target)) cerrarLista(); });
input.addEventListener("blur", () => setTimeout(cerrarLista, 120));

input.addEventListener("keydown", (e) => {
  const ops = [...lista.querySelectorAll("li[data-curso]")];
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (lista.hidden) abrirLista();
    const dir = e.key === "ArrowDown" ? 1 : -1;
    indiceActivo = (indiceActivo + dir + ops.length) % ops.length;
    ops.forEach((o, i) => o.classList.toggle("sel", i === indiceActivo));
    ops[indiceActivo]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter" && indiceActivo >= 0) {
    e.preventDefault();
    elegirCurso(ops[indiceActivo].dataset.curso);
  } else if (e.key === "Escape") {
    cerrarLista();
  }
});

/* ========================= BOTÓN E INTEGRACIÓN CON FORMS ========================= */
function listoParaInscribir() {
  return Boolean(familiaSeleccionada && cursoSeleccionado &&
    familiaSeleccionada.cursos.includes(cursoSeleccionado));   // el curso debe pertenecer a la familia
}

function construirURL() {
  const prellenado = PLANTILLA_PRELLENADA.includes("{{FAMILIA}}") && PLANTILLA_PRELLENADA.includes("{{CURSO}}")
    && PLANTILLA_PRELLENADA.startsWith("http");
  if (!prellenado) {
    console.warn("Enlace prellenado sin configurar: se abrirá el formulario sin respuestas precargadas.");
    return FORMULARIO_URL;
  }
  return PLANTILLA_PRELLENADA
    .replace("{{FAMILIA}}", encodeURIComponent(familiaSeleccionada.nombre))
    .replace("{{CURSO}}", encodeURIComponent(cursoSeleccionado));
}

function actualizarBoton() {
  const ok = listoParaInscribir();
  btn.classList.toggle("off", !ok);
  btn.setAttribute("aria-disabled", String(!ok));
  btn.tabIndex = ok ? 0 : -1;
  btn.href = ok ? construirURL() : "#";
}

btn.addEventListener("click", (e) => {
  if (!listoParaInscribir()) { e.preventDefault(); input.focus(); }   // no se puede inscribir sin curso
});

/* ========================= INICIO ========================= */
renderTarjetas();
mostrar(p1);
