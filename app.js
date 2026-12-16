// Carpeta donde se encuentran los archivos HTML (tal como aparece en tu captura)
const CARPETA_BASE = "202603 (SepDic2026)";

// Listado exacto de los 25 archivos de la imagen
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

// Referencias del DOM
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

// Construye la ruta segura respetando espacios y acentos en GitHub Pages / servidores web
function obtenerRutaCompleta(nombreArchivo) {
  return `${encodeURIComponent(CARPETA_BASE)}/${encodeURIComponent(nombreArchivo)}`;
}

// Renderiza las tarjetas en pantalla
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

// Abre el archivo HTML seleccionado dentro del visor interno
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

// Regresa al listado principal de tarjetas
function regresarAlListado() {
  marcoDocumento.src = "about:blank";
  vistaVisor.classList.add("oculto");
  vistaListado.classList.remove("oculto");
}

// Filtra por texto y categoría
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

// Eventos
buscador.addEventListener("input", aplicarFiltros);
filtroTipo.addEventListener("change", aplicarFiltros);
btnRegresar.addEventListener("click", regresarAlListado);

// Carga inicial
renderizarTarjetas(ARCHIVOS_ANALISIS);