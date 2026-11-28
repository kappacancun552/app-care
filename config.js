/* Configuración del módulo Examen Médico Laboral.
   Edite este archivo para adaptar el módulo a otro proyecto; no hace falta recompilar.
   Borre o deje comentada cualquier línea para usar el valor de fábrica. */
window.CARE_CONFIG = {
  empresa: 'Seguridad Industrial CARE S. de R.L. de C.V.', // razón social en el PDF
  empresaCorta: 'Seguridad Industrial CARE',               // texto bajo el título en pantalla
  prefijoFolio: 'CARE',        // folio: PREFIJO-ACRÓNIMO-MES-CONSECUTIVO
  baseDatos: 'care_sm',        // nombre del almacenamiento en el dispositivo; cámbielo solo en instalaciones nuevas
  // logo: 'logo.png',         // ruta a otro logotipo (PNG); si se omite, usa el logotipo CARE integrado
  // avisoPrivacidad: 'https://…',

  // Integración con un proyecto anfitrión (ver INTEGRACION.md)
  origenAnfitrion: null,       // ej. 'https://mi-empresa.github.io'; null = mismo origen que el módulo
  enviarAlAnfitrion: 'resumen',// 'no' | 'resumen' (sin datos clínicos) | 'completo' (expediente íntegro)
  enviarPdf: false             // true = adjunta el PDF del expediente al evento 'finalizado'
};
