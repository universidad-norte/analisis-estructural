// =========================================================================
// 1. CONFIGURACIÓN GENERAL Y LISTADO DE ARCHIVOS
// =========================================================================
const CARPETA_BASE = "202603 (SepDic2026)";
const AWS_ENDPOINT = "https://35r4arx1n8.execute-api.mx-central-1.amazonaws.com/default/AutenticacionAnalisisEstructura";
const STORAGE_KEY = "estructura_202603_email";

// Lista blanca de correos autorizados para entrar al portal
const ALLOWED_EMAILS = [
  "adrian.garza@un.edu.mx",
  "adriana.villalobosa@un.edu.mx",
  "alberto.garzar@un.edu.mx",
  "alberto.melchorg@un.edu.mx",
  "amaranta.chavezr@un.edu.mx",
  "ana.alvarezr@un.edu.mx",
  "ana.verdind@un.edu.mx",
  "andres.martinezh@un.edu.mx",
  "angel.hernandezp@un.edu.mx",
  "angel.sanchezg@un.edu.mx",
  "antonio.hernandez@un.edu.mx",
  "arturo.ortizn@un.edu.mx",
  "arturo.parram@un.edu.mx",
  "beatriz.valadezr@un.edu.mx",
  "carla.salasl@un.edu.mx",
  "carlos.beltrana@un.edu.mx",
  "carlos.puig@un.edu.mx",
  "carmen.castro@un.edu.mx",
  "carolina.cavazosd@un.edu.mx",
  "cesar.contreras@un.edu.mx",
  "cielo.alvarezd@un.edu.mx",
  "cinthia.moncada@un.edu.mx",
  "claudia.aguilera@un.edu.mx",
  "daniel.hopec@un.edu.mx",
  "daniel.vazquezt@un.edu.mx",
  "dario.gueld@un.edu.mx",
  "david.corpusm@un.edu.mx",
  "david.floresb@un.edu.mx",
  "diana.ipinas@un.edu.mx",
  "diego.sandovalp@un.edu.mx",
  "edgar.rodriguezc@un.edu.mx",
  "eduardo.gonzalezm@un.edu.mx",
  "elda.villarrealm@un.edu.mx",
  "elza.lujans@un.edu.mx",
  "erik.palaciosg@un.edu.mx",
  "erika.deleong@un.edu.mx",
  "erika.hernandezc@un.edu.mx",
  "eugenia.hernandez@un.edu.mx",
  "fany.sancheze@un.edu.mx",
  "fernando.elizondop@un.edu.mx",
  "frida.ruizm@un.edu.mx",
  "gabriela.castros@un.edu.mx",
  "gabriela.gonzalezc@un.edu.mx",
  "gregorio.pena@un.edu.mx",
  "guadalupe.ramirezm@un.edu.mx",
  "guillermo.floresr@un.edu.mx",
  "guillermo.gutierrezh@un.edu.mx",
  "guillermo.juarez@un.edu.mx",
  "guillermo.rosales@un.edu.mx",
  "hector.martinezt@un.edu.mx",
  "humberto.mendozam@un.edu.mx",
  "iran.briones@un.edu.mx",
  "janet.tenorio@un.edu.mx",
  "jesus.berlangar@un.edu.mx",
  "jesus.franco@un.edu.mx",
  "jesus.garcias@un.edu.mx",
  "jesus.garzad@un.edu.mx",
  "jesus.montanezg@un.edu.mx",
  "jesus.villalobose@un.edu.mx",
  "jonathan.haro@un.edu.mx",
  "jorge.calderonm@un.edu.mx",
  "jorge.carrizales@un.edu.mx",
  "jorge.murillor@un.edu.mx",
  "josefina.arreozolaf@un.edu.mx",
  "juan.castros@un.edu.mx",
  "juan.padillaa@un.edu.mx",
  "juan.tellor@un.edu.mx",
  "karen.valtierrah@un.edu.mx",
  "karla.hernandez@un.edu.mx",
  "laura.sosan@un.edu.mx",
  "lorena.sanchez@un.edu.mx",
  "lourdes.garcias@un.edu.mx",
  "luiscarlos.perezg@un.edu.mx",
  "magda.garza@un.edu.mx",
  "manuel.garciaa@un.edu.mx",
  "mariaelena.perez@un.edu.mx",
  "mariaelena.zarazuad@un.edu.mx",
  "mariana.itriagom@un.edu.mx",
  "maribel.morales@un.edu.mx",
  "mario.sosap@un.edu.mx",
  "martha.cruz@un.edu.mx",
  "martha.flores@un.edu.mx",
  "martha.herrera@un.edu.mx",
  "martin.rodriguez@un.edu.mx",
  "mayra.bazana@un.edu.mx",
  "miguel.rios@un.edu.mx",
  "mircaya.delagarzav@un.edu.mx",
  "miriam.novakv@un.edu.mx",
  "nailea.garciap@un.edu.mx",
  "nancy.acosta@un.edu.mx",
  "nancy.hernandez@un.edu.mx",
  "nayely.castrog@un.edu.mx",
  "nicolas.gonzalez@un.edu.mx",
  "nidia.ceballos@un.edu.mx",
  "osmel.pereza@un.edu.mx",
  "osney.pereza@un.edu.mx",
  "ovidio.valdezg@un.edu.mx",
  "pablo.chapa@un.edu.mx",
  "pedro.baezr@un.edu.mx",
  "priscila.maldonadom@un.edu.mx",
  "rafael.floresh@un.edu.mx",
  "ramiro.floresr@un.edu.mx",
  "ramon.martinez@un.edu.mx",
  "raquel.rodriguezg@un.edu.mx",
  "raul.gutierrezl@un.edu.mx",
  "ricardo.elizaldeh@un.edu.mx",
  "rolando.garzam@un.edu.mx",
  "rosa.icela.ruiz@un.edu.mx",
  "ruben.gonzalezs@un.edu.mx",
  "ruben.rossellt@un.edu.mx",
  "salvador.salinasj@un.edu.mx",
  "samuel.garcial@un.edu.mx",
  "sandra.delap@un.edu.mx",
  "sandra.vacap@un.edu.mx",
  "saul.perezr@un.edu.mx",
  "servando.delarosab@un.edu.mx",
  "silvia.nieto@un.edu.mx",
  "sonia.luna@un.edu.mx",
  "teresa.escobar@un.edu.mx",
  "ulises.lopez@un.edu.mx",
  "victor.blancor@un.edu.mx",
  "victor.fuentes@un.edu.mx",
  "victor.molinad@un.edu.mx",
  "yahir.carlosm@un.edu.mx"
];

// Listado exacto de los 25 archivos de la carpeta 202603 (SepDic2026)
const ARCHIVOS_ANALISIS = [
  { archivo: "Analisis_Estructura_Antonio_Hernández_Cisneros.html", nombre: "Antonio Hernández Cisneros", tipo: "docente" },
  { archivo: "Analisis_Estructura_Area_Humanidades.html", nombre: "Área Humanidades", tipo: "area" },
  { archivo: "Analisis_Estructura_Area_Informática.html", nombre: "Área Informática", tipo: "area" },
  { archivo: "Analisis_Estructura_Area_Ingeniería.html", nombre: "Área Ingeniería", tipo: "area" },
  { archivo: "Analisis_Estructura_Area_Leyes.html", nombre: "Área Leyes", tipo: "area" },
  { archivo: "Analisis_Estructura_Area_Posgrado.html", nombre: "Área Posgrado", tipo: "area" },
  { archivo: "Analisis_Estructura_Area_Preparatoria.html", nombre: "Área Preparatoria", tipo: "area" },
  { archivo: "Analisis_Estructura_Area_Psicología.html", nombre: "Área Psicología", tipo: "area" },
  { archivo: "Analisis_Estructura_Diego_Sandoval_Proa.html", nombre: "Diego Sandoval Proa", tipo: "docente" },
  { archivo: "Analisis_Estructura_Edgar_Rodríguez_Camacho.html", nombre: "Edgar Rodríguez Camacho", tipo: "docente" },
  { archivo: "Analisis_Estructura_Gregorio_Peña_Sánchez.html", nombre: "Gregorio Peña Sánchez", tipo: "docente" },
  { archivo: "Analisis_Estructura_Guillermo_Rosales_Hernández.html", nombre: "Guillermo Rosales Hernández", tipo: "docente" },
  { archivo: "Analisis_Estructura_Irán_Eloy_Briones_Gámez.html", nombre: "Irán Eloy Briones Gámez", tipo: "docente" },
  { archivo: "Analisis_Estructura_Janet_Gissel_Tenorio_Cuevas.html", nombre: "Janet Gissel Tenorio Cuevas", tipo: "docente" },
  { archivo: "Analisis_Estructura_Jorge_Adrián_Garza_Sepúlveda.html", nombre: "Jorge Adrián Garza Sepúlveda", tipo: "docente" },
  { archivo: "Analisis_Estructura_José_Ángel_Sánchez_Gzz.html", nombre: "José Ángel Sánchez Gzz", tipo: "docente" },
  { archivo: "Analisis_Estructura_Magdalena_Garza_Sánchez.html", nombre: "Magdalena Garza Sánchez", tipo: "docente" },
  { archivo: "Analisis_Estructura_Martha_Laura_Cruz_Pérez.html", nombre: "Martha Laura Cruz Pérez", tipo: "docente" },
  { archivo: "Analisis_Estructura_Martín_A_Rodríguez_Canales.html", nombre: "Martín A. Rodríguez Canales", tipo: "docente" },
  { archivo: "Analisis_Estructura_Nicolás_González_Fonseca.html", nombre: "Nicolás González Fonseca", tipo: "docente" },
  { archivo: "Analisis_Estructura_Nidia_Ceballos_Vela.html", nombre: "Nidia Ceballos Vela", tipo: "docente" },
  { archivo: "Analisis_Estructura_Silvia_Nieto_González.html", nombre: "Silvia Nieto González", tipo: "docente" },
  { archivo: "Analisis_Estructura_Teresa_E_Escobar_Ferrera.html", nombre: "Teresa E. Escobar Ferrera", tipo: "docente" },
  { archivo: "Analisis_Estructura_Víctor_Eliud_Molina_Dávila.html", nombre: "Víctor Eliud Molina Dávila", tipo: "docente" },
  { archivo: "Analisis_Estructura_Víctor_Fuentes_Sepúlveda.html", nombre: "Víctor Fuentes Sepúlveda", tipo: "docente" }
];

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
// 3. AUTENTICACIÓN CON GOOGLE Y CONTROL DE ACCESO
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

// Callback global que invoca Google Identity Services
window.handleCredentialResponse = async function (response) {
  mostrarMensajeLogin("Verificando credenciales institucionales...", "info");

  try {
    const res = await fetch(AWS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: response.credential })
    });

    const data = await res.json();
    const email = (data.email || "").toLowerCase().trim();

    if (data.success && ALLOWED_EMAILS.includes(email)) {
      localStorage.setItem(STORAGE_KEY, email);
      activarDashboard(email);
    } else if (data.success && !ALLOWED_EMAILS.includes(email)) {
      localStorage.removeItem(STORAGE_KEY);
      mostrarMensajeLogin(`El correo ${email} no está registrado en la lista de acceso de este portal.`);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      mostrarMensajeLogin("Acceso denegado: " + (data.message || "Cuenta no autorizada."));
    }
  } catch (error) {
    // Respaldo por si el endpoint AWS bloquea CORS desde un nuevo dominio/subcarpeta
    console.warn("Validando localmente mediante JWT:", error);
    try {
      const payload = parseJwt(response.credential);
      const email = (payload.email || "").toLowerCase().trim();

      if (payload.email_verified && ALLOWED_EMAILS.includes(email)) {
        localStorage.setItem(STORAGE_KEY, email);
        activarDashboard(email);
      } else {
        mostrarMensajeLogin(`El correo ${email} no tiene permisos para acceder a este portal.`);
      }
    } catch (jwtError) {
      mostrarMensajeLogin("Ocurrió un error al validar tu cuenta de Google. Intenta nuevamente.");
    }
  }
};

function activarDashboard(email) {
  mensajeLogin.classList.add("oculto");
  vistaLogin.classList.add("oculto");
  vistaDashboard.classList.remove("oculto");

  sesionActiva.classList.remove("oculto");
  usuarioCorreo.textContent = email;

  renderizarTarjetas(ARCHIVOS_ANALISIS);
}

function cerrarSesion() {
  localStorage.removeItem(STORAGE_KEY);
  marcoDocumento.src = "about:blank";
  vistaVisor.classList.add("oculto");
  vistaListado.classList.remove("oculto");
  vistaDashboard.classList.add("oculto");
  sesionActiva.classList.add("oculto");
  vistaLogin.classList.remove("oculto");
}

// =========================================================================
// 4. LÓGICA DEL DASHBOARD Y VISOR INTERNO
// =========================================================================
function obtenerRutaCompleta(nombreArchivo) {
  return `${encodeURIComponent(CARPETA_BASE)}/${encodeURIComponent(nombreArchivo)}`;
}

function renderizarTarjetas(lista) {
  gridTarjetas.innerHTML = "";
  contadorResultados.textContent = `${lista.length} documento${lista.length === 1 ? "" : "s"}`;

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

  const filtrados = ARCHIVOS_ANALISIS.filter((item) => {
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
// 5. EVENTOS E INICIALIZACIÓN
// =========================================================================
buscador.addEventListener("input", aplicarFiltros);
filtroTipo.addEventListener("change", aplicarFiltros);
btnRegresar.addEventListener("click", regresarAlListado);
btnLogout.addEventListener("click", cerrarSesion);

window.addEventListener("DOMContentLoaded", () => {
  const correoGuardado = localStorage.getItem(STORAGE_KEY);
  if (correoGuardado && ALLOWED_EMAILS.includes(correoGuardado)) {
    activarDashboard(correoGuardado);
  }
});