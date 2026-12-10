/*
  CONTENIDO DEL SITIO — este es el único archivo que hay que editar.

  Por sesión:
    presentacion : enlace a la presentación en Google Drive / Google Slides
    grabacion    : ID del video en Google Drive (lo que va entre /d/ y /view en el enlace)
                   o un enlace de YouTube. El video tiene que estar compartido con "cualquier persona con el enlace".
    guia, tarea  : enlaces a los documentos (tarea lleva además la fecha de entrega)
    complementario: lista de { titulo, url, tipo }  (tipo: "lectura" | "video" | "base" | "plantilla")
    abrir        : true para mostrar los materiales antes de la fecha de la sesión
*/
const doc = id => "https://docs.google.com/document/d/" + id + "/edit";
const carpeta = id => "https://drive.google.com/drive/folders/" + id;

window.CURSO = {
  titulo: "Curso de Microsoft Power BI",
  organizacion: "FECHAC",
  horario: "Jueves de 9:00 a 11:00 · hora del centro de México · Google Meet",
  meet: "",                  // enlace fijo de Google Meet del curso (opcional)
  mostrarRecursos: true,     // false para ocultar la sección Recursos
  portada: 8,            // clase a la que lleva el botón de la portada (null = la última con grabación)

  carpetas: {
    guias: carpeta("1lZKPSeqY1PLd_Vgzjn-t5UjXjWrhWOY6"),
    bases: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"),
    presentaciones: carpeta("1ME0XKVHOkrP9oRUCXNAtySpMbcYAmACG"),
    grabaciones: carpeta("1oIyYtETxCUg4GG34R-SwVOi72fLb7f_Q"),
    buzon: carpeta("19LUchXMoxVDSC88YtRbaxhUOrHCYc2rV")
  },

  sesiones: [
    {
      n: 1, fecha: "2026-10-22", titulo: "Primeros pasos en Microsoft Power BI",
      resumen: "Instalamos Power BI Desktop, cargamos la base de proyectos 2026 y armamos el primer tablero.",
      aprendemos: ["Qué es Power BI, su historia y qué hace", "Power Query (lenguaje M) y DAX: bajo código", "Conectar un Excel, recorrer las vistas y paneles", "Primera medida (Proyectos), tarjetas, barras, anillo, torta y formato básico"],
      presentacion: "https://docs.google.com/presentation/d/1AybYu8gh1QmGImIEtQkd0QoIm7VcOhHTpY930VuKAZE/edit", grabacion: "1JpLwbbwZPJyZwP2fI2iJG0mxFmSH3lXj", abrir: true,
      guia: doc("14N-FSMQV6LL4K8gBhEF3qUqj144Wx_z6DPI9KPmaFBs"),
      tarea: { url: doc("17XxBAFB_ZmoncR5cvYwlB9bRdD5sl9QIGZdo9sIT6RM"), entrega: "Miércoles 28 de octubre", resumen: "Completar el tablero y sumar un gráfico de inversión por Consejo (proyectos por mes, opcional)." },
      complementario: [
        { titulo: "Base de datos aprobados 2026 (.xlsx)", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), tipo: "base" },
        { titulo: "Introducción a Power BI Desktop (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-getting-started", tipo: "lectura" },
        { titulo: "Vista de informes en Power BI Desktop", url: "https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-report-view", tipo: "lectura" }
      ]
    },
    {
      n: 2, fecha: "2026-10-29", titulo: "Limpieza y transformación de datos",
      resumen: "En Power Query dejamos la base lista para analizar y damos los primeros pasos con DAX.",
      aprendemos: ["Power Query: tipos de dato, quitar filas que sobran, dividir columnas, reemplazar valores, columna condicional", "Pasos aplicados: la limpieza queda grabada", "Lo básico de DAX: medida o columna, SUM, DIVIDE, DISTINCTCOUNT"],
      presentacion: "https://docs.google.com/presentation/d/1ueypP5CuF6y6dQH7ZHmBIuONbRDkBnVRpERG0W0dBBs/edit", grabacion: "15eqJ37-LaQRC9v_uGr9qGDrnKppD_AMH",
      guia: doc("1oWyiLfNIf52PGW-eFRR9BgqBnT3ItOTaze-zbb7V3Yw"),
      tarea: { url: doc("1yD0SH03vGn5Q-0yxnlIMhjidnbq7MjCXhJbURj2twWM"), entrega: "Miércoles 4 de noviembre", resumen: "Limpiar un reporte de informes de seguimiento y graficar pendientes por ejecutivo." },
      complementario: [
        { titulo: "Base 2026 limpia (resultado esperado)", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), tipo: "base" },
        { titulo: "Tarea S2: informes de seguimiento (datos simulados)", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), tipo: "base" },
        { titulo: "¿Qué es Power Query? (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-query/power-query-what-is-power-query", tipo: "lectura" }
      ]
    },
    { n: 3, fecha: "2026-11-05", titulo: "Modelo relacional: trabajar con varias tablas",
      resumen: "Relacionamos proyectos, informes, ministraciones y ejecutivos en un modelo estrella.",
      aprendemos: ["Tablas de hechos y dimensiones, modelo estrella", "Relaciones uno a varios y cómo filtran", "Base de seguimiento: proyectos, informes, ministraciones y ejecutivos"],
      presentacion: "https://docs.google.com/presentation/d/1lzHnk3URnbHiQOexqznyEbT_3sCYTJ65esN4PzKpSzA/edit", grabacion: "1i9ro9BQqsxCF41OZfGXKd2Wzc3td7JWg", abrir: true,
      guia: doc("1uOUd9cYnuLT9EgE2vsw79ZmOYfqpslW6WHwu99JqhOM"),
      tarea: { url: doc("10-wqan3Kf6GgGfM6izE7ZStxZ3K8cZAnvqpYJvV5q50"), entrega: "Miércoles 11 de noviembre", resumen: "Con el mismo modelo, responder preguntas nuevas: la cartera de cada ejecutivo, programa o construcción, informes por tipo y pagos por área." },
      complementario: [
        { titulo: "Bases de datos del curso", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), tipo: "base" },
        { titulo: "Crear y administrar relaciones (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/transform-model/desktop-create-and-manage-relationships", tipo: "lectura" },
        { titulo: "Qué es un esquema de estrella (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/guidance/star-schema", tipo: "lectura" }
      ] },
    { n: 4, fecha: "2026-11-12", titulo: "Fórmulas DAX y otras transformaciones",
      resumen: "Calculamos con CALCULATE y fechas: acumulados, comparación con el año anterior y días de atraso.",
      aprendemos: ["CALCULATE y el contexto de filtro", "Tabla de calendario con CALENDARAUTO", "Inteligencia de tiempo: acumulado del año y comparación con el año anterior", "Otras fórmulas: DATEDIFF para días de atraso", "Anular dinamización (unpivot) para preguntas de selección múltiple"],
      presentacion: "https://docs.google.com/presentation/d/1uBDoTUYPkKzgoLq_lMbxt8F3yBzhu4MVMUurle3VTOQ/edit", grabacion: "1YqNT_8Trc0Z7YiAQjiVJ8uyiqtf9dUgZ",
      guia: doc("1DWsDL03l8zgnSXuivPKWQ3jzEQeGn8zcIShUZMERsUc"),
      tarea: { url: doc("1Xsm4Y7DOz95g7BZHO4mmES6HBfNpVGp_loBF4eUtla8"), entrega: "Miércoles 18 de noviembre", resumen: "Usar las mismas fórmulas para preguntas nuevas (informes aprobados, acumulado del año, monto por pagar) y terminar la página operativa." },
      complementario: [
        { titulo: "Bases de datos del curso", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), tipo: "base" },
        { titulo: "Función CALCULATE (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/dax/calculate-function-dax", tipo: "lectura" },
        { titulo: "Funciones de inteligencia de tiempo (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/dax/time-intelligence-functions-dax", tipo: "lectura" }
      ] },
    { n: 5, fecha: "2026-11-19", titulo: "Diseño de tableros",
      resumen: "Elegimos el gráfico para cada pregunta y armamos páginas claras, con el tema de FECHAC y navegación.",
      aprendemos: ["Qué gráfico usar para cada pregunta", "Paleta de colores y tema de FECHAC, portadas y orden de la página", "Anexar o combinar varias tablas", "Interacción y navegación: segmentadores sincronizados, interacciones entre gráficos, botones, información sobre herramientas"],
      presentacion: "https://docs.google.com/presentation/d/1bKD0VQiP-jWjPy5yemba5o9j0iFLMRXASwAYDtT6Ngo/edit", grabacion: "1e6Wo_ZTg4dhzRHpKBQhjmu2hVBP2ugmb",
      guia: doc("1kj-SSeUXAYtiwIiDn_vO7V8PiUy3RDERh_jQqoFy1xc"),
      tarea: { url: doc("1vQbogvGhPEUJOVxnZwezgEVpG7R5DFUamdhAibQviBk"), entrega: "Martes 24 de noviembre", resumen: "Practicar Power Query con la población objetivo y darle diseño a la página Operativo: tema, logo, título, filtros, tarjetas, gráficos y tabla." },
      complementario: [
        { titulo: "Dataset de población objetivo y bases del curso", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), tipo: "base" },
        { titulo: "Recursos: logo y tema de FECHAC para Power BI", url: carpeta("1ZMG8A9dZfwvDiq6AnfVzC9enTHpBUrss"), tipo: "plantilla" }
      ] },
    { n: 6, fecha: "2026-11-25", titulo: "Tableros según quién los usa: operativos y estratégicos",
      resumen: "Partimos de quién usa el tablero para definir preguntas e indicadores, y armamos uno operativo con indicadores de FECHAC.",
      aprendemos: ["Del público a las preguntas y los indicadores", "Tableros operativos y estratégicos: ejemplos", "Semáforos y formato condicional", "Un tablero operativo con indicadores de FECHAC (por diseñar)"],
      presentacion: "https://docs.google.com/presentation/d/14j4iFh6qe9YoXoS2znfyY7tpaCink4VnAmuJ9NGDjqk/edit", grabacion: "1pXO9viUpK7rgDl0H9cskjtsqAaHhCXR-",
      guia: doc("10YbOX3ypbyi0JPNX7w3JokyDIBFZz3ZGFn-obnmtKLs"),
      tarea: { url: doc("1u9T9GtjsUhwC45pny7UqcMc9FeF7e5G338uFptli2R4"), entrega: "Miércoles 2 de diciembre", resumen: "Con los formularios del SADAP, armar la página Estrategia para dirección y consejos: los 12 indicadores con semáforo, un indicador a la vez y el semáforo por consejo." },
      complementario: [
        { titulo: "Video: semáforo en una tabla", url: "https://drive.google.com/file/d/1ZByPNkfDXMpoH76703RgGEcfIrv3-WBv/view", tipo: "video" },
        { titulo: "Dataset de formularios MEL (SADAP) y bases del curso", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), tipo: "base" }
      ] },
    { n: 7, fecha: "2026-12-03", titulo: "Cerrar los indicadores y publicar el tablero",
      resumen: "Terminamos la página Estratégico con los indicadores de porcentaje y publicamos el tablero para que se actualice solo y llegue a quien decide.",
      aprendemos: ["Terminar la página Estratégico: semáforo, etapas y consejos", "Indicadores de porcentaje: se dividen numeradores y denominadores", "Publicar en el servicio Power BI, con la fecha de actualización a la vista", "Actualización programada, puerta de enlace y licencias", "Compartir con quien decide: compartir no es publicar en la web"],
      presentacion: "https://docs.google.com/presentation/d/1EbMsFpwup0SENKBXF7rJ8V-PyqPPMYgtTx-cHeuIevU/edit", grabacion: "1pTaa-ZiJjPUkmgAqjkQDQ4Q4oYJlcXBt",
      guia: doc("17bglwnfkO1iOjOaPkLj2KqMPdxIeHemJramK9bGdyyQ"),
      tarea: { url: doc("11Ewdh4Ts2UoCayTNJr6fUmMELRJ9UOnr3DGSoVNQx5o"), entrega: "Antes de la sesión 8 (jueves 10 de diciembre)", resumen: "Dejar el tablero listo para presentar: pulir las páginas, completar Indicadores de porcentaje, sumar 6A y 7A y, con licencia Pro, publicarlo." },
      complementario: [
        { titulo: "Recursos: tablero de la sesión 6 resuelto, logo y tema de FECHAC", url: carpeta("1ZMG8A9dZfwvDiq6AnfVzC9enTHpBUrss"), tipo: "plantilla" },
        { titulo: "Comience con el servicio Microsoft Power BI", url: "https://adoption.microsoft.com/es-es/user-training/get-started-with-microsoft-power-bi-service/", tipo: "lectura" },
        { titulo: "Publicar modelos semánticos e informes desde Power BI Desktop (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-upload-desktop-files", tipo: "lectura" },
        { titulo: "Ver informes y paneles compartidos en Power BI (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/explore-reports/end-user-shared-with-me", tipo: "lectura" },
        { titulo: "Introducción a la creación en el servicio Power BI: licencia gratuita, Pro o PPU (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/fundamentals/service-get-started", tipo: "lectura" },
        { titulo: "Configurar la actualización programada (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/connect-data/refresh-scheduled-refresh", tipo: "lectura" },
        { titulo: "Puerta de enlace de datos local", url: "https://www.microsoft.com/es-es/power-platform/products/power-bi/gateway", tipo: "lectura" }
      ] },
    { n: 8, fecha: "2026-12-10", titulo: "Tableros al día y cierre del curso",
      resumen: "Conectamos el tablero a un Excel en línea para que se actualice solo, vimos tableros de otros proyectos y cerramos el curso con Power BI e IA.",
      aprendemos: ["Conectar un Excel en línea por Web o por una carpeta de SharePoint", "Programar la actualización, con o sin puerta de enlace", "Tableros reales de otros proyectos: individual, por áreas, estratégico y de monitoreo", "Power BI con IA: medidas, revisión y documentación del tablero, con cuidado", "Cómo seguir: una persona responsable por tablero y un área de trabajo del equipo"],
      presentacion: "https://docs.google.com/presentation/d/1vM1xzIqpjqaNGO3RkhAHlRc0Z6uWn4Cz3q6Yndu5xuM/edit", grabacion: "1c5sZZe8ixWXKUQb1Vt_Xf5KzlnUBqH12", guia: "", tarea: null,
      complementario: [
        { titulo: "Recursos: archivo de la sesión 8 y ejemplo de conexión a SharePoint", url: carpeta("1ZMG8A9dZfwvDiq6AnfVzC9enTHpBUrss"), tipo: "plantilla" },
        { titulo: "Conectar y actualizar un Excel de OneDrive o SharePoint (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/connect-data/refresh-excel-file-onedrive", tipo: "lectura" },
        { titulo: "Configurar la actualización programada (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/connect-data/refresh-scheduled-refresh", tipo: "lectura" },
        { titulo: "Qué es una puerta de enlace y cuándo se necesita (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/connect-data/service-gateway-onprem", tipo: "lectura" },
        { titulo: "Publicar en la web: cuándo sí y cuándo no (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/collaborate-share/service-publish-to-web", tipo: "lectura" },
        { titulo: "Compartir informes y paneles (Microsoft Learn)", url: "https://learn.microsoft.com/es-es/power-bi/collaborate-share/service-share-dashboards", tipo: "lectura" }
      ] }
  ],

  recursos: [
    { grupo: "Aprender Power BI", items: [
      { titulo: "Introducción a Power BI Desktop", url: "https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-getting-started", fuente: "Microsoft Learn" },
      { titulo: "Dashboard in a Day: taller en línea paso a paso", url: "https://learn.microsoft.com/es-es/training/paths/dashboard-in-a-day/", fuente: "Microsoft Learn" },
      { titulo: "Taller: introducción y requisitos previos", url: "https://learn.microsoft.com/es-es/training/modules/intro-power-bi/", fuente: "Microsoft Learn" },
      { titulo: "¿Qué es Power Query?", url: "https://learn.microsoft.com/es-es/power-query/power-query-what-is-power-query", fuente: "Microsoft Learn" }
    ]},
    { grupo: "Instalación y ayuda", items: [
      { titulo: "Descargar Power BI Desktop: opciones y requisitos", url: "https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-get-the-desktop", fuente: "Microsoft Learn" },
      { titulo: "Foro oficial de la comunidad de Power BI y Fabric", url: "https://community.fabric.microsoft.com/t5/Forums/ct-p/PBI_Comm_Forums", fuente: "Comunidad Microsoft" }
    ]},
    { grupo: "Materiales del curso", items: [
      { titulo: "Bases de datos del curso", url: carpeta("1J1zqH6fC52tHJtacYFlf2_MF6pa7bK57"), fuente: "Google Drive" },
      { titulo: "Guías y ejercicios", url: carpeta("1lZKPSeqY1PLd_Vgzjn-t5UjXjWrhWOY6"), fuente: "Google Drive" },
      { titulo: "Todas las grabaciones", url: carpeta("1oIyYtETxCUg4GG34R-SwVOi72fLb7f_Q"), fuente: "Google Drive" }
    ]}
  ]
};
