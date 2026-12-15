/* Spanish text of the site. Edit the text between the backticks ` `.
   - <b>...</b> makes text bold. Keep the key on the left unchanged.
   - If a key is removed here, the English text is shown.
   - The same keys exist in en.js and es.js. */
window.CONTENT = window.CONTENT || {};
window.CONTENT.es = {

  // ---- Browser tab title and search description ----
  'meta.title': `Felipe Jorquera Díaz · Ingeniero de IA, agentes de IA generativa`,
  'meta.description': `Ingeniero de IA en Banco Falabella: agentes de IA generativa en WhatsApp y chat in-app en cuatro países. 1.er lugar mundial en el EY AI & Data Challenge 2026. Santiago, Chile.`,

  // ---- Sidebar ----
  'side.name': `Felipe Jorquera Díaz`,
  'side.bio': `Construyo los agentes de IA generativa con los que hablan los clientes de Banco Falabella por WhatsApp y chat in-app, en cuatro países. Santiago, Chile.`,
  'side.email': `felipejorqueradiaz@gmail.com`,
  'side.download': `Descargar CV (PDF)`,

  // ---- Sidebar menu ----
  'nav.summary': `Resumen`,
  'nav.experience': `Experiencia`,
  'nav.project': `Proyecto destacado`,
  'nav.awards': `Premios y reconocimientos`,
  'nav.education': `Educación`,
  'nav.skills': `Habilidades`,

  // ---- Section headings ----
  'title.summary': `Resumen`,
  'title.experience': `Experiencia`,
  'title.project': `Proyecto destacado`,
  'title.awards': `Premios y reconocimientos`,
  'title.education': `Educación`,
  'title.skills': `Habilidades`,

  // ---- Summary ----
  'summary.lead': `Ingeniero de IA. Diseño sistemas multiagente con LangGraph, RAG, tool calling y guardrails, los despliego como servicios FastAPI en Google Cloud Run y decido qué pasa a producción con benchmarks sobre golden sets, tracing y alertas. Antes, como GenAI Project Leader y Product Owner en Entel, convertí problemas de negocio en proyectos de IA y presenté resultados a ejecutivos C-level. Hoy trabajo con equipos de negocio e ingeniería en Chile, Perú, Colombia y México. Magíster en Ciencia de Datos, Universidad de Chile.`,

  // ---- Experience: Falabella ----
  'fal.company': `Falabella`,
  'fal.years': `2025 → actualidad`,
  'fal.org': `Falabella Hub Digital (Banco Falabella), Santiago`,
  'fal.role': `Especialista en IA, Agentes de IA Generativa`,
  'fal.dates': `Oct 2025 → actualidad`,
  'fal.b1': `Agente de enrutamiento activo para el <b>100% de los clientes</b> en cuatro países, con <b>+80% de precisión</b> sobre un golden set de 5.000 frases. Cada conversación se deriva a flujos estáticos, automatizaciones u otros agentes de IA.`,
  'fal.b1b': `Diseñé el enrutador: validaciones de seguridad y detección de prompt injection en paralelo, un reescritor de consultas, RAG sobre un maestro de enrutamiento en AlloyDB y un LLM que decide la intención. Definí el contrato común para integrar agentes de IA en toda la compañía.`,
  'fal.b2': `Asistente de estados de cuenta en WhatsApp: sistema multiagente con tool calling sobre las APIs de estado de cuenta y transacciones, y tres fuentes RAG. <b>NPS 85</b>, <b>87%</b> de las conversaciones resueltas sin intervención humana, p90 de <b>2 min a 40 s</b>.`,
  'fal.b3': `Los agentes se despliegan como servicios FastAPI en Cloud Run, con tests y CI/CD. Los agentes conversacionales promedian <b>NPS +65</b> y superan las <b>100K conversaciones al mes</b>.`,
  'fal.b3b': `Elijo modelos y prompts con benchmarks sobre golden sets, reales entregados por el negocio y sintéticos generados con LLMs, y comparo costo, latencia y precisión.`,
  'fal.b4': `Modelos de ML para Falabella Seguros Perú: <b>+10% de contactabilidad</b>, <b>+4% en ventas</b>.`,

  // ---- Experience: Entel ----
  'ent.company': `Entel`,
  'ent.years': `2022 → 2025`,
  'ent.org': `Entel Empresas (B2B), Santiago`,
  'ent.r1.title': `Data Scientist Especialista`,
  'ent.r1.dates': `Dic 2022 → Ago 2024`,
  'ent.r1.text': `Construí <b>cinco modelos de ML</b> en Python y AWS Athena: propensión de fuga B2B, zonas de alto tráfico, fallas de antenas, predicción de NPS y de CSAT. Top Entel 2024–2025.`,
  'ent.r2.title': `Data Scientist Senior<span class="tag">Ascenso</span>`,
  'ent.r2.dates': `Sep 2024 → Abr 2025`,
  'ent.r2.text': `Lideré la analítica de llamadas con IA sobre <b>más de 100.000 interacciones al mes</b>, combinando speech-to-text, ML tradicional y GenAI. Escribí los prompts, definí casos de uso, KPIs y roadmap, y presenté a ejecutivos C-level. Los hallazgos cambiaron KPIs comerciales y el diseño de customer journeys.`,
  'ent.r3.title': `Product Owner Canal WhatsApp B2B <span class="tag">Ascenso</span>`,
  'ent.r3.dates': `Abr → Sep 2025`,
  'ent.r3.text': `Lideré la célula de desarrollo del chatbot y del canal WhatsApp de Entel Empresas: backlog, historias de usuario y puente entre negocio e ingeniería. Rediseñé el ciclo de mejora continua en torno a la experiencia de cliente y los datos.`,

  // ---- Experience: Itaú ----
  'itau.company': `Itaú`,
  'itau.years': `2021 → 2022`,
  'itau.org': `Banco Itaú Chile, Santiago`,
  'itau.title': `Analista de Negocios, Practicante de Data Science`,
  'itau.dates': `Dic 2021 → Nov 2022`,
  'itau.text': `Automaticé la entrega de KPIs de variación de ventas y conversión con SQL y Excel, escribí historias de usuario para planes de mejora de experiencia de cliente, y mantuve y recalibré modelos en Python ya en producción.`,

  // ---- Featured project ----
  'proj.kicker': `EY AI &amp; Data Challenge 2026 · 1.er lugar mundial`,
  'proj.title': `Leyendo el río`,
  'proj.p1': `Estimación de tres parámetros de calidad del agua de ríos en Sudáfrica: alcalinidad total, conductividad eléctrica y fósforo reactivo disuelto. Equipo TrAIned Different, junto a Rodrigo Jorquera Díaz. Más de 55.000 participantes de más de 100 países; presentado en Snowflake Summit 2026.`,
  'proj.p2': `La calidad del agua de un río es una memoria de lo que ocurrió aguas arriba días antes. Solo con variables satelitales y climáticas el puntaje fue 0,34. Al agregar la química rezagada de cada estación subió a 0,8109, con un ensamble de XGBoost, LightGBM y CatBoost, validación agrupada por estación y explicaciones SHAP.`,
  'proj.p3': `Resultados: R² de <b>0,885</b> en alcalinidad, <b>0,866</b> en conductividad y <b>0,612</b> en fósforo, desde una línea base de 0,3408. Construido con datos abiertos (registros in situ del gobierno, Landsat, TerraClimate, CHIRPS, SoilGrids y más) y Snowflake como feature store. Aplicado sobre pronósticos del clima, el mismo modelo estima condiciones futuras del río.`,
  'proj.note': `El fósforo es el objetivo más difícil, porque los eventos de lluvia extrema son escasos en los datos de entrenamiento. Lo declaramos como una limitación.`,
  'proj.cap1': `En el escenario de Snowflake Summit 2026 en San Francisco, presentando el proyecto.`,
  'proj.cap2': `Anuncio de EY de los ganadores 2026: equipo TrAIned Different, Chile.`,
  'proj.cap3': `Recibiendo el premio junto al equipo de EY en su oficina de Chile.`,
  'proj.cap4': `Nota en El Mercurio (21 de mayo de 2026): el primer equipo latinoamericano en ganar el desafío.`,
  'proj.cap5': `Snowflake Summit 2026, San Francisco.`,

  // ---- Awards ----
  'aw.ey.year': `2026`,
  'aw.ey.title': `EY AI &amp; Data Challenge`,
  'aw.ey.sub': `1.er lugar mundial`,
  'aw.ey.more': `Estimación de la calidad del agua de ríos en Sudáfrica, con el equipo TrAIned Different. Primer lugar entre más de 55.000 participantes de más de 100 países.`,
  'aw.link': `Ver en LinkedIn`,
  'aw.aws.year': `2025`,
  'aw.aws.title': `AWS All Builders Welcome Grant`,
  'aw.aws.more': `Seleccionado en el programa global de AWS para tecnólogos de alto potencial: mentoría, formación avanzada en la nube y patrocinio completo para asistir a AWS re:Invent.`,
  'aw.entel.year': `2024–2025`,
  'aw.entel.title': `Top Entel`,
  'aw.entel.more': `Reconocimiento interno por desempeño e influencia destacados, por construir cinco modelos de IA en Entel Empresas (B2B).`,
  'aw.bain.year': `2022`,
  'aw.bain.title': `Bain &amp; Company Strategic Challenge South America`,
  'aw.bain.sub': `Finalista`,
  'aw.bain.more': `Predicción de deforestación en Pará, Brasil, con The Nature Conservancy. Finalista entre más de 200 equipos latinoamericanos; presentado en la final en São Paulo.`,
  'aw.itau.year': `2021`,
  'aw.itau.title': `Batalla de Datos, Banco Itaú Chile`,
  'aw.itau.sub': `1.er lugar`,
  'aw.itau.more': `Predicción de fuga de clientes a partir de datos transaccionales. Uno de los seis equipos finalistas que presentaron resultados con foco de negocio y gestión.`,
  'aw.uch.year': `2019–2021`,
  'aw.uch.title': `Alumno Destacado`,
  'aw.uch.sub': `Ingeniería Civil Industrial`,
  'aw.uch.more': `Universidad de Chile, tres años consecutivos.`,

  // ---- Education ----
  'edu.1': `<b>Magíster en Ciencia de Datos</b>, Universidad de Chile, 2023–2025, distinción máxima. Tesis: mantenimiento predictivo de equipos de transmisión en sitios de antenas de telecomunicaciones.`,
  'edu.2': `<b>Ingeniería Civil Industrial</b>, Universidad de Chile, 2017–2022, distinción máxima.`,
  'edu.3': `Inteligencia Artificial y Experiencia de Cliente, Universidad Adolfo Ibáñez, mayo 2025.`,
  'edu.4': `McKinsey Forward Program, junio 2025.`,

  // ---- Skills ----
  'sk.genai.label': `GenAI`,
  'sk.genai.items': `LangGraph, LangChain, sistemas multiagente, RAG, búsqueda vectorial, tool calling, guardrails, evaluación con golden sets`,
  'sk.models.label': `Modelos`,
  'sk.models.items': `GPT en Azure AI Foundry, Vertex AI`,
  'sk.code.label': `Código`,
  'sk.code.items': `Python (FastAPI, async, testing), R, SQL`,
  'sk.ml.label': `ML`,
  'sk.ml.items': `Modelos de clasificación y propensión, predicción de fuga, redes neuronales, XGBoost, LightGBM, CatBoost, scikit-learn, SHAP, Optuna`,
  'sk.cloud.label': `Cloud`,
  'sk.cloud.items': `GCP (Cloud Run, Vertex AI, BigQuery, AlloyDB, Earth Engine), Azure AI Foundry, AWS (EC2, S3, Lambda, SageMaker, Athena), Snowflake, Docker, CI/CD`,
  'sk.analytics.label': `Analítica`,
  'sk.analytics.items': `Tableau, Looker Studio, Power BI, Excel`,
  'sk.lang.label': `Idiomas`,
  'sk.lang.items': `Español (nativo), inglés (avanzado)`,

  // ---- Screen-reader labels (not visible) ----
  'aria.profile-and-sections': `Perfil y secciones`,
  'aria.sections': `Secciones`,
  'aria.language': `Idioma`,
  'aria.theme': `Tema`,
  'aria.light': `Modo claro`,
  'aria.dark': `Modo oscuro`,
  'aria.project-photos': `Fotos del proyecto`,
  'aria.awards-carousel': `Carrusel de premios`,
  'aria.award-1': `Premio 1`,
  'aria.award-2': `Premio 2`,
  'aria.award-3': `Premio 3`,
  'aria.award-4': `Premio 4`,
  'aria.award-5': `Premio 5`,
  'aria.award-6': `Premio 6`,
  'aria.awards': `Premios`,
  'aria.previous-award': `Premio anterior`,
  'aria.next-award': `Premio siguiente`,
}