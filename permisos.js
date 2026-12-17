/**
 * ============================================================================
 * ARCHIVO DE CONFIGURACIÓN DE ACCESOS Y PERMISOS (SIN BASE DE DATOS)
 * ============================================================================
 * INSTRUCCIONES PARA EL DESARROLLADOR:
 * 1. ADMIN_UNICO: Este correo tiene acceso total a TODAS las páginas internas.
 * 2. PERMISOS_POR_USUARIO: Relaciona cada correo (@un.edu.mx) con el arreglo de
 *    archivos HTML que tiene permitido visualizar dentro de CARPETA_BASE.
 *    - Usa "*" si deseas darle acceso completo a un coordinador específico.
 *    - Respeta exactamente el nombre del archivo (incluyendo acentos y .html).
 * ============================================================================
 */

const CONFIG_PORTAL = {
  CARPETA_BASE: "paginas/202603 (SepDic2026)",
  AWS_ENDPOINT: "https://35r4arx1n8.execute-api.mx-central-1.amazonaws.com/default/AutenticacionAnalisisEstructura", // <-- Reemplaza por tu nueva URL de AWS
  
// Lista de Administradores (todos tienen acceso total a TODAS las páginas internas)
  ADMINISTRADORES: [
    "ricardo.elizaldeh@un.edu.mx",
    "ovidio.valdezg@un.edu.mx",
    "marcelo.gonzalez@un.edu.mx",
    "jaime.delgado@un.edu.mx"
  ],
  // Catálogo maestro de páginas internas disponibles en la carpeta
  CATALOGO_PAGINAS: [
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
  ],

  // Relación fija: Correo -> Lista de páginas internas autorizadas
  PERMISOS_POR_USUARIO: {
    // Ejemplo de coordinador con acceso total ("*"):
    // "coordinador.general@un.edu.mx": ["*"],

    // Ejemplo de director de área con varias páginas asignadas:
    // "director.ingenieria@un.edu.mx": [
    //   "Analisis_Estructura_Area_Ingeniería.html",
    //   "Analisis_Estructura_Area_Informática.html"
    // ],

    // Docentes con su análisis individual asignado:
    "adrian.garza@un.edu.mx": ["Analisis_Estructura_Jorge_Adrián_Garza_Sepúlveda.html"],
    "angel.sanchezg@un.edu.mx": ["Analisis_Estructura_José_Ángel_Sánchez_Gzz.html"],
    "antonio.hernandez@un.edu.mx": ["Analisis_Estructura_Antonio_Hernández_Cisneros.html"],
    "diego.sandovalp@un.edu.mx": ["Analisis_Estructura_Diego_Sandoval_Proa.html"],
    "edgar.rodriguezc@un.edu.mx": ["Analisis_Estructura_Edgar_Rodríguez_Camacho.html"],
    "gregorio.pena@un.edu.mx": ["Analisis_Estructura_Gregorio_Peña_Sánchez.html"],
    "guillermo.rosales@un.edu.mx": ["Analisis_Estructura_Guillermo_Rosales_Hernández.html"],
    "iran.briones@un.edu.mx": ["Analisis_Estructura_Irán_Eloy_Briones_Gámez.html"],
    "janet.tenorio@un.edu.mx": ["Analisis_Estructura_Janet_Gissel_Tenorio_Cuevas.html"],
    "magda.garza@un.edu.mx": ["Analisis_Estructura_Magdalena_Garza_Sánchez.html"],
    "martha.cruz@un.edu.mx": ["Analisis_Estructura_Martha_Laura_Cruz_Pérez.html"],
    "martin.rodriguez@un.edu.mx": ["Analisis_Estructura_Martín_A_Rodríguez_Canales.html"],
    "nicolas.gonzalez@un.edu.mx": ["Analisis_Estructura_Nicolás_González_Fonseca.html"],
    "nidia.ceballos@un.edu.mx": ["Analisis_Estructura_Nidia_Ceballos_Vela.html"],
    "silvia.nieto@un.edu.mx": ["Analisis_Estructura_Silvia_Nieto_González.html"],
    "teresa.escobar@un.edu.mx": ["Analisis_Estructura_Teresa_E_Escobar_Ferrera.html"],
    "victor.fuentes@un.edu.mx": ["Analisis_Estructura_Víctor_Fuentes_Sepúlveda.html"],
    "victor.molinad@un.edu.mx": ["Analisis_Estructura_Víctor_Eliud_Molina_Dávila.html"],
    "martin.rodriguez@un.edu.mx": ["Analisis_Estructura_Area_Humanidades.html"],
    "pablo.chapa@un.edu.mx": ["Analisis_Estructura_Area_Informática.html"],
    "pablo.chapa@un.edu.mx": ["Analisis_Estructura_Area_Ingeniería.html"],
    "nidia.ceballos@un.edu.mx": ["Analisis_Estructura_Area_Leyes.html"],
    "martha.cruz@un.edu.mx": ["Analisis_Estructura_Area_Posgrado.html"],
    "gregorio.pena@un.edu.mx":["Analisis_Estructura_Area_Preparatoria.html"],
    "guillermo.rosales@un.edu.mx":["Analisis_Estructura_Area_Psicología.html"]
  }
};