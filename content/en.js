/* English text of the site. Edit the text between the backticks ` `.
   - <b>...</b> makes text bold. Keep the key on the left unchanged.
   - If a key is removed here, the English text is shown.
   - The same keys exist in en.js and es.js. */
window.CONTENT = window.CONTENT || {};
window.CONTENT.en = {

  // ---- Browser tab title and search description ----
  'meta.title': `Felipe Jorquera Díaz · AI Engineer, Generative AI Agents`,
  'meta.description': `AI engineer at Banco Falabella: generative AI agents on WhatsApp and in-app chat in four countries. 1st place worldwide at the EY AI & Data Challenge 2026. Santiago, Chile.`,

  // ---- Sidebar ----
  'side.name': `Felipe Jorquera Díaz`,
  'side.bio': `I build the generative AI agents that Banco Falabella customers talk to on WhatsApp and in-app chat, in four countries. Santiago, Chile.`,
  'side.email': `felipejorqueradiaz@gmail.com`,
  'side.download': `Download CV (PDF)`,

  // ---- Sidebar menu ----
  'nav.summary': `Summary`,
  'nav.experience': `Experience`,
  'nav.project': `Featured project`,
  'nav.awards': `Awards and recognition`,
  'nav.education': `Education`,
  'nav.skills': `Skills`,

  // ---- Section headings ----
  'title.summary': `Summary`,
  'title.experience': `Experience`,
  'title.project': `Featured project`,
  'title.awards': `Awards and recognition`,
  'title.education': `Education`,
  'title.skills': `Skills`,

  // ---- Summary ----
  'summary.lead': `AI engineer. I design multi-agent systems with LangGraph, RAG, tool calling and guardrails, ship them as FastAPI services on Google Cloud Run, and decide what goes to production with golden-set benchmarks, tracing and alerting. Earlier, as GenAI Project Leader and Product Owner at Entel, I turned business problems into AI projects and presented results to C-level executives. Today I work with business and engineering teams in Chile, Peru, Colombia and Mexico. MSc in Data Science, University of Chile.`,

  // ---- Experience: Falabella ----
  'fal.company': `Falabella`,
  'fal.years': `2025 → present`,
  'fal.org': `Falabella Hub Digital (Banco Falabella), Santiago`,
  'fal.role': `AI Specialist, Generative AI Agents`,
  'fal.dates': `Oct 2025 → present`,
  'fal.b1': `Routing agent live for <b>100% of customers</b> in four countries, with <b>80%+ accuracy</b> on a 5,000-utterance golden set. Each conversation is routed to static flows, automations or other AI agents.`,
  'fal.b1b': `I designed the router: security checks and prompt-injection detection in parallel, a query rewriter, RAG over a routing master in AlloyDB, and an LLM that decides the intent. I defined the common contract for integrating AI agents across the company.`,
  'fal.b2': `Account-statement assistant on WhatsApp: a multi-agent system with tool calling over the account-statement and transactions APIs, and three RAG sources. <b>NPS 85</b>, <b>87%</b> of conversations resolved without a human, p90 from <b>2 min to 40 s</b>.`,
  'fal.b3': `Agents ship as FastAPI services on Cloud Run, with tests and CI/CD. The conversational agents average <b>NPS +65</b> and exceed <b>100K conversations per month</b>.`,
  'fal.b3b': `I choose models and prompts with benchmarks on golden sets, both real ones provided by the business and synthetic ones generated with LLMs, comparing cost, latency and accuracy.`,
  'fal.b4': `ML models for Falabella Seguros Peru: <b>+10% contactability</b>, <b>+4% sales</b>.`,

  // ---- Experience: Entel ----
  'ent.company': `Entel`,
  'ent.years': `2022 → 2025`,
  'ent.org': `Entel Empresas (B2B), Santiago`,
  'ent.r1.title': `Specialist Data Scientist`,
  'ent.r1.dates': `Dec 2022 → Aug 2024`,
  'ent.r1.text': `Built <b>five ML models</b> in Python and AWS Athena: B2B churn propensity, high-traffic zones, antenna failures, and NPS and CSAT prediction. Top Entel 2024–2025.`,
  'ent.r2.title': `Senior Data Scientist<span class="tag">Promotion</span>`,
  'ent.r2.dates': `Sep 2024 → Apr 2025`,
  'ent.r2.text': `Led AI call analytics over <b>100,000+ interactions per month</b>, combining speech-to-text, traditional ML and GenAI. I wrote the prompts, defined use cases, KPIs and roadmap, and presented to C-level executives. The findings changed commercial KPIs and the design of customer journeys.`,
  'ent.r3.title': `Product Owner, B2B WhatsApp Channel <span class="tag">Promotion</span>`,
  'ent.r3.dates': `Apr → Sep 2025`,
  'ent.r3.text': `Led the development cell for the Entel Empresas chatbot and WhatsApp channel: backlog, user stories, and the bridge between business and engineering. I rebuilt the continuous-improvement cycle around customer experience and data.`,

  // ---- Experience: Itaú ----
  'itau.company': `Itaú`,
  'itau.years': `2021 → 2022`,
  'itau.org': `Banco Itaú Chile, Santiago`,
  'itau.title': `Business Analyst, Data Science Intern`,
  'itau.dates': `Dec 2021 → Nov 2022`,
  'itau.text': `Automated the delivery of sales-variation and conversion KPIs with SQL and Excel, wrote user stories for customer-experience improvement plans, and maintained and recalibrated models already in production in Python.`,

  // ---- Featured project ----
  'proj.kicker': `EY AI &amp; Data Challenge 2026 · 1st place worldwide`,
  'proj.title': `Reading the River`,
  'proj.p1': `Estimating three water-quality parameters in South African rivers: total alkalinity, electrical conductivity and dissolved reactive phosphorus. Team TrAIned Different, with Rodrigo Jorquera Díaz. More than 55,000 participants from over 100 countries; presented at Snowflake Summit 2026.`,
  'proj.p2': `A river's water quality is a memory of what happened upstream days earlier. With satellite and climate variables alone, the score was 0.34. Adding each station's lagged chemistry raised it to 0.8109, using an ensemble of XGBoost, LightGBM and CatBoost, station-grouped validation and SHAP explanations.`,
  'proj.p3': `Results: R² of <b>0.885</b> for alkalinity, <b>0.866</b> for conductivity and <b>0.612</b> for phosphorus, from a baseline of 0.3408. Built with open data (government in-situ records, Landsat, TerraClimate, CHIRPS, SoilGrids and more) and Snowflake as the feature store. Applied to weather forecasts, the same model estimates future river conditions.`,
  'proj.note': `Phosphorus is the hardest target, because extreme rainfall events are scarce in the training data. We state it as a limitation.`,
  'proj.cap1': `On the Snowflake Summit 2026 stage in San Francisco, presenting the project.`,
  'proj.cap2': `EY's announcement of the 2026 winners: team TrAIned Different, Chile.`,
  'proj.cap3': `Receiving the award with the EY team at their Chile office.`,
  'proj.cap4': `Article in El Mercurio (May 21, 2026): the first Latin American team to win the challenge.`,
  'proj.cap5': `Snowflake Summit 2026, San Francisco.`,

  // ---- Awards ----
  'aw.ey.year': `2026`,
  'aw.ey.title': `EY AI &amp; Data Challenge`,
  'aw.ey.sub': `1st place worldwide`,
  'aw.ey.more': `Water-quality estimation for South African rivers, with team TrAIned Different. First place among more than 55,000 participants from over 100 countries.`,
  'aw.link': `View on LinkedIn`,
  'aw.aws.year': `2025`,
  'aw.aws.title': `AWS All Builders Welcome Grant`,
  'aw.aws.more': `Selected for AWS's global program for high-potential technologists: mentorship, advanced cloud training and fully sponsored attendance at AWS re:Invent.`,
  'aw.entel.year': `2024–2025`,
  'aw.entel.title': `Top Entel`,
  'aw.entel.more': `Internal recognition for outstanding performance and influence, for building five AI models at Entel Empresas (B2B).`,
  'aw.bain.year': `2022`,
  'aw.bain.title': `Bain &amp; Company Strategic Challenge South America`,
  'aw.bain.sub': `Finalist`,
  'aw.bain.more': `Deforestation prediction in Pará, Brazil, with The Nature Conservancy. Finalist among more than 200 Latin American teams; presented at the final in São Paulo.`,
  'aw.itau.year': `2021`,
  'aw.itau.title': `Batalla de Datos, Banco Itaú Chile`,
  'aw.itau.sub': `1st place`,
  'aw.itau.more': `Customer churn prediction from transactional data. One of six finalist teams that presented results with a business and management focus.`,
  'aw.uch.year': `2019–2021`,
  'aw.uch.title': `Outstanding Student`,
  'aw.uch.sub': `Industrial Civil Engineering`,
  'aw.uch.more': `University of Chile, three years in a row.`,

  // ---- Education ----
  'edu.1': `<b>Master of Data Science</b>, University of Chile, 2023–2025, highest distinction. Thesis: predictive maintenance of transmission equipment at telecom antenna sites.`,
  'edu.2': `<b>Industrial Civil Engineering</b>, University of Chile, 2017–2022, highest distinction.`,
  'edu.3': `Artificial Intelligence and Customer Experience, Universidad Adolfo Ibáñez, May 2025.`,
  'edu.4': `McKinsey Forward Program, June 2025.`,

  // ---- Skills ----
  'sk.genai.label': `GenAI`,
  'sk.genai.items': `LangGraph, LangChain, multi-agent systems, RAG, vector search, tool calling, guardrails, golden-set evaluation`,
  'sk.models.label': `Models`,
  'sk.models.items': `GPT on Azure AI Foundry, Vertex AI`,
  'sk.code.label': `Code`,
  'sk.code.items': `Python (FastAPI, async, testing), R, SQL`,
  'sk.ml.label': `ML`,
  'sk.ml.items': `Classification and propensity models, churn prediction, neural networks, XGBoost, LightGBM, CatBoost, scikit-learn, SHAP, Optuna`,
  'sk.cloud.label': `Cloud`,
  'sk.cloud.items': `GCP (Cloud Run, Vertex AI, BigQuery, AlloyDB, Earth Engine), Azure AI Foundry, AWS (EC2, S3, Lambda, SageMaker, Athena), Snowflake, Docker, CI/CD`,
  'sk.analytics.label': `Analytics`,
  'sk.analytics.items': `Tableau, Looker Studio, Power BI, Excel`,
  'sk.lang.label': `Languages`,
  'sk.lang.items': `Spanish (native), English (advanced)`,

  // ---- Screen-reader labels (not visible) ----
  'aria.profile-and-sections': `Profile and sections`,
  'aria.sections': `Sections`,
  'aria.language': `Language`,
  'aria.theme': `Theme`,
  'aria.light': `Light mode`,
  'aria.dark': `Dark mode`,
  'aria.project-photos': `Project photos`,
  'aria.awards-carousel': `Awards carousel`,
  'aria.award-1': `Award 1`,
  'aria.award-2': `Award 2`,
  'aria.award-3': `Award 3`,
  'aria.award-4': `Award 4`,
  'aria.award-5': `Award 5`,
  'aria.award-6': `Award 6`,
  'aria.awards': `Awards`,
  'aria.previous-award': `Previous award`,
  'aria.next-award': `Next award`,
}