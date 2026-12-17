// =========================================================================
// 1. INICIALIZACIÓN DE CONFIGURACIÓN DESDE permisos.js
// =========================================================================
const CARPETA_BASE = CONFIG_PORTAL.CARPETA_BASE;
const AWS_ENDPOINT = CONFIG_PORTAL.AWS_ENDPOINT;
const ADMINISTRADORES = CONFIG_PORTAL.ADMINISTRADORES.map((c) => c.toLowerCase().trim());
const CATALOGO_PAGINAS = CONFIG_PORTAL.CATALOGO_PAGINAS;
const PERMISOS_POR_USUARIO = CONFIG_PORTAL.PERMISOS_POR_USUARIO;
const STORAGE_KEY = "estructura_202603_email";

// Estado de la sesión actual
let archivosPermitidosUsuario = [];

// =========================================================================
// 2. REFERENCIAS DEL DOM
// =========================================================================
const vistaLogin = document.getElementById("vista-login");
const vistaDashboard = document.getElementById("vista-dashboard");
const sesionActiva = document.getElementById("sesion-activa");
const usuarioCorreo = document.getElementById("usuario-correo");
const btnLogout = document.getElementById("btn-logout");
const mensajeLogin = document.getElementById("mensaje-login");

const gridTarjetas = document.getElementById("grid-tarjetas");
const buscador = document.getElementById("buscador");
const filtroTipo = document.getElementById("filtro-tipo");
const contadorResultados = document.getElementById("contador-resultados");

const vistaListado = document.getElementById("vista-listado");
const vistaVisor = document.getElementById("vista-visor");
const marcoDocumento = document.getElementById("marco-documento");
const visorTitulo = document.getElementById("visor-titulo");
const visorArchivo = document.getElementById("visor-archivo");
const btnNuevaPestana = document.getElementById("btn-nueva-pestana");
const btnRegresar = document.getElementById("btn-regresar");

// =========================================================================
// 3. RESOLUCIÓN DE PERMISOS POR USUARIO
// =========================================================================
function obtenerPermisosDeUsuario(email) {
  const correoNormalizado = (email || "").toLowerCase().trim();

  // Si está en la lista de Administradores, tiene acceso a todo el catálogo
  if (ADMINISTRADORES.includes(correoNormalizado)) {
    return [...CATALOGO_PAGINAS];
  }

  const entrada = Object.entries(PERMISOS_POR_USUARIO).find(
    ([correoKey]) => correoKey.toLowerCase().trim() === correoNormalizado
  );

  if (!entrada) return [];

  const listaArchivos = entrada[1];
  if (listaArchivos.includes("*")) {
    return [...CATALOGO_PAGINAS];
  }

  return CATALOGO_PAGINAS.filter((pagina) => listaArchivos.includes(pagina.archivo));
}

function usuarioTienePermiso(email) {
  return obtenerPermisosDeUsuario(email).length > 0;
}

// =========================================================================
// 4. AUTENTICACIÓN CON GOOGLE Y CONTROL DE ACCESO
// =========================================================================
function mostrarMensajeLogin(texto, tipo = "error") {
  mensajeLogin.textContent = texto;
  mensajeLogin.className = `mensaje-login ${tipo === "info" ? "info" : ""}`;
  mensajeLogin.classList.remove("oculto");
}

function parseJwt(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    window.atob(base64).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
  );
  return JSON.parse(jsonPayload);
}

window.handleCredentialResponse = async function (response) {
  mostrarMensajeLogin("Verificando credenciales y permisos asignados...", "info");

  try {
    const res = await fetch(AWS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: response.credential })
    });

    const data = await res.json();
    const email = (data.email || "").toLowerCase().trim();

    if (data.success && usuarioTienePermiso(email)) {
      localStorage.setItem(STORAGE_KEY, email);
      activarDashboard(email);
    } else if (data.success && !usuarioTienePermiso(email)) {
      localStorage.removeItem(STORAGE_KEY);
      mostrarMensajeLogin(`El correo ${email} no tiene páginas asignadas en permisos.js.`);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      mostrarMensajeLogin("Acceso denegado: " + (data.message || "Cuenta no autorizada."));
    }
  } catch (error) {
    // Respaldo mediante decodificación de token JWT si AWS no responde
    try {
      const payload = parseJwt(response.credential);
      const email = (payload.email || "").toLowerCase().trim();

      if (payload.email_verified && usuarioTienePermiso(email)) {
        localStorage.setItem(STORAGE_KEY, email);
        activarDashboard(email);
      } else {
        mostrarMensajeLogin(`El correo ${email} no tiene páginas asignadas en este portal.`);
      }
    } catch (jwtError) {
      mostrarMensajeLogin("Ocurrió un error al validar tu cuenta de Google. Intenta nuevamente.");
    }
  }
};

function activarDashboard(email) {
  const correoNormalizado = email.toLowerCase().trim();
  archivosPermitidosUsuario = obtenerPermisosDeUsuario(correoNormalizado);

  mensajeLogin.classList.add("oculto");
  vistaLogin.classList.add("oculto");
  vistaDashboard.classList.remove("oculto");

  sesionActiva.classList.remove("oculto");
  const esAdmin = ADMINISTRADORES.includes(correoNormalizado);
  usuarioCorreo.textContent = esAdmin ? `${correoNormalizado} (Admin)` : correoNormalizado;

  actualizarOpcionesFiltro(archivosPermitidosUsuario);
  renderizarTarjetas(archivosPermitidosUsuario);
}

function cerrarSesion() {
  localStorage.removeItem(STORAGE_KEY);
  archivosPermitidosUsuario = [];
  marcoDocumento.src = "about:blank";
  vistaVisor.classList.add("oculto");
  vistaListado.classList.remove("oculto");
  vistaDashboard.classList.add("oculto");
  sesionActiva.classList.add("oculto");
  vistaLogin.classList.remove("oculto");
}

// =========================================================================
// 5. LÓGICA DEL DASHBOARD Y VISOR INTERNO
// =========================================================================
function actualizarOpcionesFiltro(lista) {
  const totalAreas = lista.filter((i) => i.tipo === "area").length;
  const totalDocentes = lista.filter((i) => i.tipo === "docente").length;

  filtroTipo.innerHTML = `
    <option value="todos">Todos (${lista.length})</option>
    ${totalAreas > 0 ? `<option value="area">Por Área Académica (${totalAreas})</option>` : ""}
    ${totalDocentes > 0 ? `<option value="docente">Por Docente / Responsable (${totalDocentes})</option>` : ""}
  `;
}

function obtenerRutaCompleta(nombreArchivo) {
  const rutaCarpetas = CARPETA_BASE
    .split("/")
    .map((segmento) => encodeURIComponent(segmento))
    .join("/");

  return `${rutaCarpetas}/${encodeURIComponent(nombreArchivo)}`;
}

function renderizarTarjetas(lista) {
  gridTarjetas.innerHTML = "";
  contadorResultados.textContent = `${lista.length} documento${lista.length === 1 ? "" : "s"} asignado${lista.length === 1 ? "" : "s"}`;

  if (lista.length === 0) {
    gridTarjetas.innerHTML = `<p>No se encontraron análisis que coincidan con tu búsqueda.</p>`;
    return;
  }

  lista.forEach((item) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = `tarjeta ${item.tipo === "area" ? "tipo-area" : "tipo-docente"}`;

    const etiqueta = item.tipo === "area" ? "Área Académica" : "Análisis Individual";

    tarjeta.innerHTML = `
      <div>
        <span class="badge-categoria">${etiqueta}</span>
        <h2 class="tarjeta-titulo">${item.nombre}</h2>
        <p class="tarjeta-archivo">${item.archivo}</p>
      </div>
      <button type="button" class="btn-abrir">Ver análisis</button>
    `;

    tarjeta.querySelector(".btn-abrir").addEventListener("click", () => {
      abrirDocumento(item);
    });

    gridTarjetas.appendChild(tarjeta);
  });
}

function abrirDocumento(item) {
  // Doble verificación de seguridad antes de abrir el iframe
  const autorizado = archivosPermitidosUsuario.some((p) => p.archivo === item.archivo);
  if (!autorizado) {
    alert("No tienes permisos para visualizar este documento.");
    return;
  }

  const ruta = obtenerRutaCompleta(item.archivo);

  visorTitulo.textContent = item.nombre;
  visorArchivo.textContent = `${CARPETA_BASE}/${item.archivo}`;
  marcoDocumento.src = ruta;
  btnNuevaPestana.href = ruta;

  vistaListado.classList.add("oculto");
  vistaVisor.classList.remove("oculto");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function regresarAlListado() {
  marcoDocumento.src = "about:blank";
  vistaVisor.classList.add("oculto");
  vistaListado.classList.remove("oculto");
}

function aplicarFiltros() {
  const texto = buscador.value.trim().toLowerCase();
  const categoria = filtroTipo.value;

  const filtrados = archivosPermitidosUsuario.filter((item) => {
    const coincideTexto =
      item.nombre.toLowerCase().includes(texto) ||
      item.archivo.toLowerCase().includes(texto);
    const coincideCategoria =
      categoria === "todos" || item.tipo === categoria;

    return coincideTexto && coincideCategoria;
  });

  renderizarTarjetas(filtrados);
}

// =========================================================================
// 6. EVENTOS E INICIALIZACIÓN
// =========================================================================
buscador.addEventListener("input", aplicarFiltros);
filtroTipo.addEventListener("change", aplicarFiltros);
btnRegresar.addEventListener("click", regresarAlListado);
btnLogout.addEventListener("click", cerrarSesion);

window.addEventListener("DOMContentLoaded", () => {
  const correoGuardado = localStorage.getItem(STORAGE_KEY);
  if (correoGuardado && usuarioTienePermiso(correoGuardado)) {
    activarDashboard(correoGuardado);
  }
});