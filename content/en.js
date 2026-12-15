/* English text of the site. Edit the text between the backticks ` `.
   - <b>...</b> makes text bold. Keep the key on the left unchanged.
   - index.html only holds the layout; it reads every text from here.
   - The same keys exist in en.js and es.js. */
window.CONTENT = window.CONTENT || {};
window.CONTENT.en = {

  // ---- Browser tab title and search description ----
  'meta.title': `Felipe Jorquera Díaz, digital CV`,
  'meta.description': `AI engineer building generative AI agents. Santiago, Chile.`,

  // ---- Sidebar ----
  'side.name': `Felipe Jorquera Díaz`,
  'side.bio': `AI engineer building the generative AI agents behind Banco Falabella's WhatsApp and in-app chat in four countries. Santiago, Chile.`,
  'side.email': `felipejorqueradiaz@gmail.com`,
  'side.download': `Download CV (PDF)`,

  // ---- Sidebar menu ----
  'nav.summary': `Summary`,
  'nav.experience': `Experience`,
  'nav.project': `Featured project`,
  'nav.awards': `Awards`,
  'nav.education': `Education`,
  'nav.skills': `Skills`,

  // ---- Section headings ----
  'title.summary': `Summary`,
  'title.experience': `Experience`,
  'title.project': `Featured project`,
  'title.awards': `Awards`,
  'title.education': `Education`,
  'title.skills': `Skills`,

  // ---- Summary ----
  'summary.lead': `AI engineer who designs multi-agent systems with LangGraph, RAG, tool calling and guardrails, ships them as FastAPI services on Google Cloud Run, and decides what goes to production with golden-set benchmarks, tracing and alerting. Earlier, as GenAI Project Leader and Product Owner at Entel, I turned business problems into AI projects and presented results to C-level executives. I work daily with business and engineering teams in Chile, Peru, Colombia and Mexico. MSc in Data Science, University of Chile.`,

  // ---- Experience: Falabella ----
  'fal.company': `Falabella`,
  'fal.years': `2025 → present`,
  'fal.org': `Falabella Hub Digital (Banco Falabella), Santiago`,
  'fal.role': `AI Specialist, Generative AI Agents`,
  'fal.dates': `Oct 2025 → present`,
  'fal.b1': `Routing agent live for <b>100% of customers</b> in four countries, <b>84% accuracy</b> on a 5,000-utterance golden set. Sends each conversation to static flows, automations or other AI agents.`,
  'fal.b1b': `Router design: parallel security and prompt-injection checks, a query rewriter, RAG over a routing master on AlloyDB, then an LLM picks the intent. Defined the common contract for integrating AI agents across the company.`,
  'fal.b2': `Account-statement assistant on WhatsApp: multi-agent system with tool calling over statement and transaction APIs and three RAG sources. <b>NPS 85</b>, <b>87%</b> resolved without a human, p90 from <b>2 min to 40 s</b>.`,
  'fal.b3': `Agents ship as FastAPI services on Cloud Run with tests and CI/CD. Other agents average <b>NPS +65</b> at 100K+ conversations per month.`,
  'fal.b3b': `Models and prompts chosen with golden-set benchmarks, real sets from the business and synthetic sets generated with LLMs, compared on cost, latency and accuracy.`,
  'fal.b4': `ML models for Falabella Seguros Peru: <b>+10% contactability</b>, <b>+4% sales</b>.`,

  // ---- Experience: Entel ----
  'ent.company': `Entel`,
  'ent.years': `2022 → 2025`,
  'ent.org': `Entel Empresas (B2B), Santiago`,
  'ent.r1.title': `Senior Data Scientist`,
  'ent.r1.dates': `Dec 2022 → Aug 2024`,
  'ent.r1.text': `Built <b>five ML models</b> in Python and AWS Athena: B2B churn propensity, high-traffic zones, antenna failure, NPS and CSAT prediction. Top Entel 2024–2025.`,
  'ent.r2.title': `GenAI Project Leader <span class="tag">Promotion</span>`,
  'ent.r2.dates': `Sep 2024 → Apr 2025`,
  'ent.r2.text': `Led AI call analytics over <b>100,000+ interactions per month</b>, combining speech-to-text, traditional ML and GenAI. Wrote the prompts, defined use cases, KPIs and roadmap, and presented to C-level executives. The findings changed commercial KPIs and customer-journey design.`,
  'ent.r3.title': `Product Owner <span class="tag">Promotion</span>`,
  'ent.r3.dates': `Apr → Sep 2025`,
  'ent.r3.text': `Led the development cell for Entel Empresas' chatbot and WhatsApp channel, from backlog and user stories to the improvement loop, which I rebuilt around customer experience and data.`,

  // ---- Experience: Itaú ----
  'itau.company': `Itaú`,
  'itau.years': `2021 → 2022`,
  'itau.org': `Banco Itaú Chile, Santiago`,
  'itau.title': `Business Analyst, Data Science Intern`,
  'itau.dates': `Dec 2021 → Nov 2022`,
  'itau.text': `Automated KPI delivery on sales variation and conversion with SQL and Excel, wrote user stories for customer-experience action plans, and maintained and recalibrated Python models already in production.`,

  // ---- Featured project ----
  'proj.kicker': `EY AI &amp; Data Challenge 2026 · 1st place worldwide`,
  'proj.title': `Reading the River`,
  'proj.p1': `Estimating three river water-quality parameters in South Africa: total alkalinity, electrical conductivity and dissolved reactive phosphorus. Team TrAIned Different, with Rodrigo Jorquera Díaz. 55,000+ participants from 100+ countries; presented at Snowflake Summit 2026.`,
  'proj.p2': `River water quality is a memory of what happened upstream days before. Satellite and climate features alone scored 0.34. Adding lagged chemistry from each station took the score to 0.8109, with an XGBoost, LightGBM and CatBoost ensemble, station-grouped validation and SHAP explanations.`,
  'proj.p3': `Results: R² <b>0.885</b> for alkalinity, <b>0.866</b> for conductivity and <b>0.612</b> for phosphorus, up from a 0.3408 baseline. Built on open data (government in-situ records, Landsat, TerraClimate, CHIRPS, SoilGrids and more) with Snowflake as the feature store. Run on weather forecasts, the same model estimates future river conditions.`,
  'proj.note': `Phosphorus is the hardest target, because extreme-rainfall events are rare in the training data. We state this as a limitation.`,
  'proj.cap1': `On stage at Snowflake Summit 2026 in San Francisco, presenting the project.`,
  'proj.cap2': `EY's announcement of the 2026 winners: Team TrAIned Different, Chile.`,
  'proj.cap3': `Receiving the prize with the EY team at its Chile office.`,
  'proj.cap4': `Featured in El Mercurio (May 21, 2026): the first Latin American team to win the challenge.`,
  'proj.cap5': `Snowflake Summit 2026, San Francisco.`,

  // ---- Awards ----
  'aw.ey.year': `2026`,
  'aw.ey.title': `EY AI &amp; Data Challenge`,
  'aw.ey.sub': `1st place worldwide`,
  'aw.ey.more': `Team TrAIned Different, with Rodrigo Jorquera Díaz. 55,000+ participants from 100+ countries; presented at Snowflake Summit 2026.`,
  'aw.link': `View on LinkedIn`,
  'aw.aws.year': `2025`,
  'aw.aws.title': `AWS All Builders Welcome Grant`,
  'aw.aws.more': `Selected for AWS's global program for high-potential technologists: mentorship, advanced cloud training and full sponsorship to AWS re:Invent.`,
  'aw.entel.year': `2024–2025`,
  'aw.entel.title': `Top Entel`,
  'aw.entel.more': `Internal award for top performance and influence, for building five AI models at Entel Empresas (B2B).`,
  'aw.bain.year': `2022`,
  'aw.bain.title': `Bain &amp; Company Strategic Challenge South America`,
  'aw.bain.sub': `Finalist`,
  'aw.bain.more': `Deforestation prediction in Pará, Brazil, with The Nature Conservancy. Finalist among 200+ Latin American teams; presented at the finals in São Paulo.`,
  'aw.itau.year': `2021`,
  'aw.itau.title': `Batalla de Datos, Banco Itaú Chile`,
  'aw.itau.sub': `1st place`,
  'aw.itau.more': `Customer churn prediction from transactional data. One of six finalist teams to present results with a business and management focus.`,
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
};
