import OpenAI from "openai";

const MODEL = "gpt-4.1-mini";
// Netlify Server must send response headers within 20 s, so cap each AI call.
const AI_TIMEOUT_MS = 16_000;

const openai = new OpenAI();

export const SECTION_PROMPTS: Record<string, string> = {
  overview: `You are a startup advisor. Given the startup idea below, generate a JSON with keys:
name, tagline, pitch, problem, solution, target_users, uvp

Startup idea: {idea}

Return ONLY valid JSON, no explanation.`,

  market: `You are a market analyst. Given the startup idea below, generate a JSON with keys:
tam, sam, som, trends (array of strings), growth_opportunities

Startup idea: {idea}

Return ONLY valid JSON.`,

  revenue: `You are a business model expert. Given the startup idea below, generate a JSON with keys:
models (array of strings), costs (array of strings), partners (array of strings), channels (array of strings)

Startup idea: {idea}

Return ONLY valid JSON.`,

  funding: `You are an Indian startup funding advisor. Given the idea, list relevant Indian & global funding sources.
Return JSON with keys: options (array of objects with: name, type, amount, description), tips (array of strings)

Startup idea: {idea}

Return ONLY valid JSON.`,

  competitors: `You are a competitive intelligence analyst. Analyze competitor landscape using knowledge of
Startup India, Y Combinator, TechCrunch articles, and funding guides.
Return JSON with keys: overview, competitors (array of objects with: name, description, threat, weakness), advantage

Startup idea: {idea}

Return ONLY valid JSON.`,

  techstack: `You are a senior software architect. Suggest the ideal tech stack for this startup.
Return JSON with keys: frontend (array), backend (array), database (array), ai (array), deployment (array), ibm (array), rationale

Startup idea: {idea}

Return ONLY valid JSON.`,

  mvp: `You are an agile project manager. Create a 4-week MVP roadmap.
Return JSON with keys:
weeks (array of objects with: theme, tasks[array of strings]), milestones_30 (array of strings), metrics (array of strings)

Startup idea: {idea}

Return ONLY valid JSON.`,

  pitch_deck: `You are a pitch deck expert. Create a 6-slide pitch deck outline.
Return JSON with keys: problem, solution, market, business_model, revenue, vision (each a string)

Startup idea: {idea}

Return ONLY valid JSON.`,
};

export function extractJson(text: string): Record<string, unknown> {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return {};
  try {
    return JSON.parse(match[0]);
  } catch {
    return {};
  }
}

async function generateSection(section: string, idea: string) {
  const prompt = SECTION_PROMPTS[section].replace("{idea}", idea);
  try {
    const completion = await openai.chat.completions.create(
      {
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 1200,
        temperature: 0.4,
      },
      { timeout: AI_TIMEOUT_MS, maxRetries: 0 },
    );
    const parsed = extractJson(completion.choices[0]?.message?.content ?? "");
    if (Object.keys(parsed).length > 0) return parsed;
    console.warn(`[blueprint] Empty JSON for section "${section}", using fallback`);
  } catch (err) {
    console.error(`[blueprint] AI error for section "${section}": ${String(err).slice(0, 200)} — using fallback`);
  }
  return mockSection(section, idea);
}

export async function generateFullBlueprint(idea: string) {
  const sections = Object.keys(SECTION_PROMPTS);
  const results = await Promise.all(sections.map((s) => generateSection(s, idea)));
  return Object.fromEntries(sections.map((s, i) => [s, results[i]]));
}

/** Deterministic fallback content, used only if the AI call fails. */
function mockSection(section: string, ideaFull: string): Record<string, unknown> {
  const idea = ideaFull || "your startup";
  switch (section) {
    case "overview":
      return {
        name: "IdeaForge AI",
        tagline: `Empowering innovation for ${idea.slice(0, 40)}`,
        pitch: `IdeaForge AI transforms ${idea} into actionable business insights using cutting-edge AI.`,
        problem: "Entrepreneurs lack fast, structured guidance when ideating new startups.",
        solution: "AI-powered blueprint generation that covers market, finance and technical dimensions instantly.",
        target_users: "Early-stage founders, student entrepreneurs, innovation labs.",
        uvp: "Complete business plan in under 60 seconds.",
      };
    case "market":
      return {
        tam: "$120 billion (Global B2B SaaS)",
        sam: "$18 billion (South Asia SME market)",
        som: "$300 million (India early-stage startups)",
        trends: [
          "AI adoption in SMEs growing 40% YoY",
          "India added 1,300+ startups in 2023",
          "Government push: Startup India registered 1.1L+ startups",
          "Generative AI tools market CAGR 35.6% through 2030",
        ],
        growth_opportunities:
          "Tier-2 & Tier-3 city entrepreneurs, vernacular language support, government incubator integrations.",
      };
    case "revenue":
      return {
        models: [
          "Freemium — free 3 blueprints/month, Pro at ₹999/month",
          "Pay-per-export — ₹199 per PDF/pitch deck download",
          "Enterprise SaaS — white-label for incubators & accelerators",
          "API licensing — B2B integration for banks and NBFCs",
        ],
        costs: ["Cloud hosting", "LLM API calls", "Database", "Marketing & partnerships"],
        partners: ["Startup India", "NASSCOM 10000 Startups", "IBM Venture Hub", "T-Hub Hyderabad"],
        channels: ["SEO / Content Marketing", "LinkedIn", "College placement cells", "Product Hunt", "YouTube"],
      };
    case "funding":
      return {
        options: [
          { type: "Government", name: "Startup India Seed Fund Scheme (SISFS)", amount: "Up to ₹20 Lakh", description: "Grants for early-stage startups via DPIIT-recognised incubators." },
          { type: "Government", name: "MSME Technology Upgradation", amount: "Up to ₹50 Lakh", description: "Subsidized loans for technology-driven MSMEs." },
          { type: "Bank/NBFC", name: "SIDBI Startup Loan", amount: "₹10L–₹5Cr", description: "Collateral-free loans for DPIIT-registered startups." },
          { type: "VC", name: "Y Combinator", amount: "$500,000", description: "YC invests $500K in early-stage companies globally including India." },
          { type: "Incubator", name: "T-Hub / NASSCOM 10000 Startups", amount: "Equity + Grants", description: "Government-backed incubators offering mentorship, funding and networking." },
        ],
        tips: [
          "Register on DPIIT Startup India portal first (free and unlocks many schemes)",
          "Apply for 80-IAC tax exemption after DPIIT recognition",
          "Maintain proper financial records from day one for due diligence",
          "Build an MVP before approaching VCs — traction matters most",
        ],
      };
    case "competitors":
      return {
        overview: `The market for ${idea.slice(0, 50)} is moderately competitive with several funded players but significant gaps in the Indian Tier-2 market.`,
        competitors: [
          { name: "Bizplan.com", description: "US-based business plan SaaS, not India-specific.", threat: "Low", weakness: "No vernacular support, no Indian funding guidance" },
          { name: "Enloop", description: "Automated business plan generator with financials.", threat: "Medium", weakness: "No AI advisory, generic output" },
          { name: "LivePlan", description: "Feature-rich business planning tool used by 1M+ entrepreneurs.", threat: "High", weakness: "Expensive, not designed for Indian ecosystem" },
        ],
        advantage: "Combines AI with Indian regulatory context (Startup India, MSME, SIDBI) and instant PDF export in one platform.",
      };
    case "techstack":
      return {
        frontend: ["React 18", "Vite", "Tailwind CSS", "Framer Motion"],
        backend: ["Node.js", "Netlify Server"],
        database: ["Postgres (Netlify Database)"],
        ai: ["LLM via Netlify AI Gateway"],
        deployment: ["Netlify"],
        ibm: ["watsonx.ai", "IBM Cloud Object Storage"],
        rationale: "This stack balances developer velocity, scalability and low operational overhead.",
      };
    case "mvp":
      return {
        weeks: [
          { theme: "Foundation", tasks: ["Scaffold frontend + API", "Auth", "Database setup", "CI/CD"] },
          { theme: "Core AI Features", tasks: ["Prompt engineering", "Overview & Market sections", "Basic UI", "API wiring"] },
          { theme: "Advanced Features", tasks: ["Competitor analysis", "Funding advisor", "PDF export", "History dashboard"] },
          { theme: "Polish & Deploy", tasks: ["Pitch deck generator", "Animations", "Deploy", "Final testing & demo"] },
        ],
        milestones_30: ["Working MVP with AI", "All 8 blueprint sections functional", "PDF export live", "Deployed and accessible via URL"],
        metrics: ["Blueprint generated in < 15 seconds", "PDF renders correctly on all browsers", "API response time < 3s at p95", "Zero unhandled exceptions in production"],
      };
    case "pitch_deck":
      return {
        problem: `Entrepreneurs building ${idea.slice(0, 60)} struggle to get structured, actionable business guidance quickly.`,
        solution: "An AI co-founder that generates a complete startup blueprint — market, revenue, funding, and tech — in 60 seconds.",
        market: "₹5,400 Cr+ Indian startup support market, growing 40% YoY.",
        business_model: "Freemium SaaS: free tier → Pro ₹999/month → Enterprise white-label for incubators.",
        revenue: "Year 1: ₹25 Lakh ARR. Year 2: ₹2 Cr ARR. Year 3: ₹10 Cr ARR.",
        vision: "Become the #1 AI co-founder platform in South Asia.",
      };
    default:
      return {};
  }
}
