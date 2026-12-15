/* Language switcher: English lives in index.html, Spanish in ES below.
   Elements carry data-i18n (innerHTML) or data-i18n-aria (aria-label). */
(function () {
  var ES = 
{
    "side.bio": "Ingeniero de IA que construye los agentes de IA generativa detrás del WhatsApp y el chat in-app de Banco Falabella en cuatro países. Santiago, Chile.",
    "nav.summary": "Resumen",
    "nav.experience": "Experiencia",
    "nav.project": "Proyecto destacado",
    "nav.awards": "Premios",
    "nav.education": "Educación",
    "nav.skills": "Habilidades",
    "side.download": "Descargar CV (PDF)",
    "title.summary": "Resumen",
    "title.experience": "Experiencia",
    "title.awards": "Premios",
    "title.education": "Educación",
    "title.skills": "Habilidades",
    "title.project": "Proyecto destacado",
    "summary.lead": "Ingeniero de IA que diseña sistemas multiagente con LangGraph, RAG, tool calling y guardrails, los despliega como servicios FastAPI en Google Cloud Run y decide qué pasa a producción con benchmarks sobre golden sets, tracing y alertas. Antes, como GenAI Project Leader y Product Owner en Entel, convertí problemas de negocio en proyectos de IA y presenté resultados a ejecutivos C-level. Magíster en Ciencia de Datos, Universidad de Chile.",
    "fal.years": "2025 → actualidad",
    "fal.role": "Especialista en IA, Agentes de IA Generativa",
    "fal.dates": "Oct 2025 → actualidad",
    "fal.b1": "Agente de enrutamiento en producción para el <b>100% de los clientes</b> en cuatro países, con <b>84% de precisión</b> sobre un golden set de 5.000 frases.",
    "fal.b2": "Asistente de estados de cuenta: <b>NPS 85</b>, <b>87%</b> resuelto sin intervención humana, p90 de <b>2 min a 40 s</b>.",
    "fal.b3": "Los agentes se despliegan como servicios FastAPI en Cloud Run con tests y CI/CD. Los demás agentes promedian <b>NPS +65</b> con más de 100K conversaciones al mes.",
    "fal.b4": "Modelos de ML para Falabella Seguros Perú: <b>+10% de contactabilidad</b>, <b>+4% en ventas</b>.",
    "ent.r1.title": "Data Scientist Senior",
    "ent.r1.dates": "Dic 2022 → Ago 2024",
    "ent.r1.text": "Construí <b>cinco modelos de ML</b> en Python y AWS Athena. Top Entel 2024–2025.",
    "ent.r2.title": "Líder de Proyectos GenAI <span class=\"tag\">Ascenso</span>",
    "ent.r2.dates": "Sep 2024 → Abr 2025",
    "ent.r2.text": "Lideré la analítica de llamadas con IA sobre <b>más de 100.000 interacciones al mes</b>, escribí los prompts y presenté a ejecutivos C-level.",
    "ent.r3.title": "Product Owner <span class=\"tag\">Ascenso</span>",
    "ent.r3.dates": "Abr → Sep 2025",
    "ent.r3.text": "Lideré la célula de desarrollo de chatbot y WhatsApp, desde el backlog y las historias de usuario hasta el ciclo de mejora.",
    "itau.title": "Analista de Negocios, Practicante de Data Science",
    "itau.dates": "Dic 2021 → Nov 2022",
    "itau.text": "Automaticé la entrega de KPIs con SQL y Excel, y mantuve y recalibré modelos en Python ya en producción.",
    "proj.kicker": "EY AI &amp; Data Challenge 2026 · 1.er lugar mundial",
    "proj.title": "Leyendo el río",
    "proj.p1": "Estimación de tres parámetros de calidad del agua de ríos en Sudáfrica: alcalinidad total, conductividad eléctrica y fósforo reactivo disuelto. Equipo TrAIned Different, junto a Rodrigo Jorquera Díaz. Más de 55.000 participantes de más de 100 países; presentado en Snowflake Summit 2026.",
    "proj.p2": "La calidad del agua de un río es una memoria de lo que ocurrió aguas arriba días antes. Solo con variables satelitales y climáticas el puntaje fue 0,34. Agregar la química rezagada de cada estación llevó el puntaje a 0,8109, con un ensamble de XGBoost, LightGBM y CatBoost, validación agrupada por estación y explicaciones SHAP.",
    "proj.note": "El fósforo es el objetivo más difícil, porque los eventos de lluvia extrema son escasos en los datos de entrenamiento. Lo declaramos como una limitación.",
    "proj.cap1": "[Breve descripción de la foto 1]",
    "proj.cap2": "[Breve descripción de la foto 2]",
    "proj.cap3": "[Breve descripción de la foto 3]",
    "proj.cap4": "[Breve descripción de la foto 4]",
    "proj.cap5": "[Breve descripción de la foto 5]",
    "aw.ey.sub": "1.er lugar mundial",
    "aw.ey.more": "Equipo TrAIned Different, junto a Rodrigo Jorquera Díaz. Más de 55.000 participantes de más de 100 países; presentado en Snowflake Summit 2026.",
    "aw.aws.more": "[Una línea sobre lo que cubrió la beca]",
    "aw.entel.more": "[Una línea sobre por qué te reconocieron]",
    "aw.bain.sub": "Finalista",
    "aw.bain.more": "[Una línea sobre el caso y tu equipo]",
    "aw.itau.sub": "1.er lugar",
    "aw.itau.more": "[Una línea sobre el desafío y tu solución]",
    "aw.uch.title": "Alumno Destacado",
    "aw.uch.sub": "Ingeniería Civil Industrial",
    "aw.uch.more": "Universidad de Chile.",
    "aw.link": "Ver en LinkedIn",
    "edu.1": "<b>Magíster en Ciencia de Datos</b>, Universidad de Chile, 2023–2025, distinción máxima. Tesis: mantenimiento predictivo de equipos de transmisión en sitios de antenas de telecomunicaciones.",
    "edu.2": "<b>Ingeniería Civil Industrial</b>, Universidad de Chile, 2017–2022, distinción máxima.",
    "edu.3": "Inteligencia Artificial y Experiencia de Cliente, Universidad Adolfo Ibáñez, mayo 2025.",
    "edu.4": "McKinsey Forward Program, junio 2025.",
    "sk.genai": "LangGraph, LangChain, sistemas multiagente, RAG, búsqueda vectorial, tool calling, guardrails, evaluación con golden sets",
    "sk.models": "Modelos",
    "sk.code": "Código",
    "sk.lang": "Idiomas",
    "sk.lang.dd": "Español (nativo), inglés (avanzado)",
    "aria.profile-and-sections": "Perfil y secciones",
    "aria.sections": "Secciones",
    "aria.awards-carousel": "Carrusel de premios",
    "aria.awards": "Premios",
    "aria.project-photos": "Fotos del proyecto",
    "aria.previous-award": "Premio anterior",
    "aria.next-award": "Premio siguiente",
    "aria.award-1": "Premio 1",
    "aria.award-2": "Premio 2",
    "aria.award-3": "Premio 3",
    "aria.award-4": "Premio 4",
    "aria.award-5": "Premio 5",
    "aria.award-6": "Premio 6",
    "aria.language": "Idioma",
    "aria.theme": "Tema",
    "aria.light": "Modo claro",
    "aria.dark": "Modo oscuro"
  };

  var META = {
    en: { title: document.title, description: '' },
    es: {
      title: 'Felipe Jorquera Díaz, CV digital',
      description: 'Ingeniero de IA que construye agentes de IA generativa. Santiago, Chile.'
    }
  };
  var STORAGE_KEY = 'lang';
  var metaDesc = document.querySelector('meta[name="description"]');
  META.en.description = metaDesc ? metaDesc.content : '';

  var textEls = document.querySelectorAll('[data-i18n]');
  var ariaEls = document.querySelectorAll('[data-i18n-aria]');
  textEls.forEach(function (el) { el.dataset.i18nEn = el.innerHTML; });
  ariaEls.forEach(function (el) { el.dataset.i18nAriaEn = el.getAttribute('aria-label'); });

  function apply(lang) {
    var es = lang === 'es';
    textEls.forEach(function (el) {
      var t = es && ES[el.dataset.i18n];
      el.innerHTML = t || el.dataset.i18nEn;
    });
    ariaEls.forEach(function (el) {
      var t = es && ES[el.dataset.i18nAria];
      el.setAttribute('aria-label', t || el.dataset.i18nAriaEn);
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    if (metaDesc) metaDesc.content = META[lang].description;
    document.querySelectorAll('.lang [data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
  }

  function saved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  document.querySelectorAll('.lang [data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.dataset.lang;
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      apply(lang);
    });
  });

  var initial = saved() || ((navigator.language || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (initial !== 'en') apply(initial);
})();
