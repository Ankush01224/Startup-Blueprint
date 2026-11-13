"""
IBM Granite LLM client using ibm-watsonx-ai SDK.
Falls back to a mock generator when no API key is configured or WML is inactive.
"""
import json
import re
from config import WATSONX_API_KEY, WATSONX_PROJECT_ID, WATSONX_URL, GRANITE_MODEL

_client = None
_use_mock = not WATSONX_API_KEY or WATSONX_API_KEY == "your_ibm_watsonx_api_key_here"


def _get_client():
    global _client
    if _client is None:
        from ibm_watsonx_ai import APIClient, Credentials
        creds = Credentials(url=WATSONX_URL, api_key=WATSONX_API_KEY)
        _client = APIClient(creds)
    return _client


def ask_granite(prompt: str, max_tokens: int = 1500) -> str:
    """Send a prompt to IBM Granite and return the text response."""
    if _use_mock:
        return _mock_response(prompt)
    try:
        client = _get_client()
        from ibm_watsonx_ai.foundation_models import ModelInference
        model = ModelInference(
            model_id=GRANITE_MODEL,
            api_client=client,
            project_id=WATSONX_PROJECT_ID,
            params={
                "max_new_tokens": max_tokens,
                "decoding_method": "greedy",
                "repetition_penalty": 1.1,
            }
        )
        response = model.generate_text(prompt)
        return response
    except Exception as e:
        err = str(e)
        if "Inactive" in err:
            print("[Granite] WML instance is Inactive — go to cloud.ibm.com > Resource list > Watson Machine Learning > Reactivate. Falling back to mock.")
        elif "invalid_instance_status" in err:
            print("[Granite] WML instance status error — reactivate on IBM Cloud. Falling back to mock.")
        else:
            print(f"[Granite] Error: {err[:200]} — falling back to mock")
        return _mock_response(prompt)


def extract_json(text: str) -> dict:
    """Extract the first JSON object from a string."""
    match = re.search(r'\{[\s\S]*\}', text)
    if match:
        try:
            return json.loads(match.group())
        except json.JSONDecodeError:
            pass
    return {}


def _mock_response(prompt: str) -> str:
    """Deterministic mock response so the app works without an IBM API key."""
    idea = "your startup"
    for line in prompt.split('\n'):
        if 'idea:' in line.lower():
            idea = line.split(':', 1)[-1].strip()
            break

    # Build a plausible generic JSON depending on the section requested
    if '"overview"' in prompt or 'name, tagline' in prompt.lower():
        return json.dumps({
            "name": "IdeaForge AI",
            "tagline": f"Empowering innovation for {idea[:40]}",
            "pitch": f"IdeaForge AI transforms {idea} into actionable business insights using cutting-edge AI.",
            "problem": "Entrepreneurs lack fast, structured guidance when ideating new startups.",
            "solution": "AI-powered blueprint generation that covers market, finance and technical dimensions instantly.",
            "target_users": "Early-stage founders, student entrepreneurs, innovation labs.",
            "uvp": "Complete business plan in under 60 seconds, powered by IBM Granite."
        })
    if '"market"' in prompt or 'TAM' in prompt:
        return json.dumps({
            "tam": "$120 billion (Global B2B SaaS)",
            "sam": "$18 billion (South Asia SME market)",
            "som": "$300 million (India early-stage startups)",
            "trends": [
                "AI adoption in SMEs growing 40% YoY",
                "India added 1,300+ startups in 2023",
                "Government push: Startup India registered 1.1L+ startups",
                "Generative AI tools market CAGR 35.6% through 2030"
            ],
            "growth_opportunities": "Tier-2 & Tier-3 city entrepreneurs, vernacular language support, government incubator integrations."
        })
    if '"revenue"' in prompt or 'business model' in prompt.lower():
        return json.dumps({
            "models": [
                "Freemium — free 3 blueprints/month, Pro at ₹999/month",
                "Pay-per-export — ₹199 per PDF/pitch deck download",
                "Enterprise SaaS — white-label for incubators & accelerators",
                "API licensing — B2B integration for banks and NBFCs"
            ],
            "costs": ["Cloud hosting (IBM Cloud / Render)", "LLM API calls", "MongoDB Atlas", "Marketing & partnerships"],
            "partners": ["Startup India", "NASSCOM 10000 Startups", "IBM Venture Hub", "T-Hub Hyderabad"],
            "channels": ["SEO / Content Marketing", "LinkedIn", "College placement cells", "Product Hunt", "YouTube"]
        })
    if '"funding"' in prompt or 'funding' in prompt.lower():
        return json.dumps({
            "options": [
                {"type": "Government", "name": "Startup India Seed Fund Scheme (SISFS)", "amount": "Up to ₹20 Lakh", "description": "Grants for early-stage startups via DPIIT-recognised incubators."},
                {"type": "Government", "name": "MSME Technology Upgradation", "amount": "Up to ₹50 Lakh", "description": "Subsidized loans for technology-driven MSMEs."},
                {"type": "Bank/NBFC", "name": "SIDBI Startup Loan", "amount": "₹10L–₹5Cr", "description": "Collateral-free loans for DPIIT-registered startups."},
                {"type": "Grant", "name": "IBM Hyper Protect Accelerator", "amount": "Credits + Mentorship", "description": "IBM cloud credits and access to enterprise mentors."},
                {"type": "VC", "name": "Y Combinator India Track", "amount": "$500,000", "description": "YC invests $500K in early-stage companies globally including India."},
                {"type": "Incubator", "name": "T-Hub / NASSCOM 10000 Startups", "amount": "Equity + Grants", "description": "Government-backed incubators offering mentorship, funding and networking."}
            ],
            "tips": [
                "Register on DPIIT Startup India portal first (free and unlocks many schemes)",
                "Apply for 80-IAC tax exemption after DPIIT recognition",
                "Maintain proper financial records from day one for due diligence",
                "Build an MVP before approaching VCs — traction matters most"
            ]
        })
    if '"competitors"' in prompt or 'competitor' in prompt.lower():
        return json.dumps({
            "overview": f"The market for {idea[:50]} is moderately competitive with several funded players but significant gaps in the Indian Tier-2 market.",
            "competitors": [
                {"name": "Bizplan.com", "description": "US-based business plan SaaS, not India-specific.", "threat": "Low", "weakness": "No vernacular support, no Indian funding guidance"},
                {"name": "Enloop", "description": "Automated business plan generator with financials.", "threat": "Medium", "weakness": "No AI advisory, generic output, no IBM integration"},
                {"name": "LivePlan", "description": "Feature-rich business planning tool used by 1M+ entrepreneurs.", "threat": "High", "weakness": "Expensive ($20/mo USD), not designed for Indian ecosystem"},
                {"name": "Notion AI templates", "description": "Manual startup templates via Notion AI.", "threat": "Medium", "weakness": "Requires manual effort, no structured blueprints"}
            ],
            "advantage": "IdeaForge AI is the only tool that combines IBM Granite AI with Indian regulatory context (Startup India, MSME, SIDBI), Tier-2 language support, and instant PDF export — all in one platform."
        })
    if '"techstack"' in prompt or 'tech stack' in prompt.lower():
        return json.dumps({
            "frontend": ["React 18", "Vite", "Tailwind CSS", "Framer Motion"],
            "backend": ["FastAPI", "Python 3.11", "Pydantic v2"],
            "database": ["MongoDB Atlas", "Motor (async)"],
            "ai": ["IBM Granite 13B Instruct", "RAG with FAISS", "LangChain"],
            "deployment": ["Vercel (Frontend)", "Render (Backend)", "Docker"],
            "ibm": ["watsonx.ai", "IBM Cloud Lite", "IBM Cloud Object Storage"],
            "rationale": "This stack balances developer velocity (React + FastAPI), scalability (MongoDB Atlas), and IBM ecosystem compliance (watsonx.ai + Granite) required by the internship evaluation."
        })
    if '"mvp"' in prompt or 'mvp' in prompt.lower() or 'week' in prompt.lower():
        return json.dumps({
            "weeks": [
                {"theme": "Foundation", "tasks": ["Set up IBM Cloud & watsonx.ai", "Scaffold React + FastAPI", "Auth (JWT)", "MongoDB connection"]},
                {"theme": "Core AI Features", "tasks": ["Granite prompt engineering", "Overview & Market sections", "Basic UI with Tailwind", "API wiring"]},
                {"theme": "Advanced Features", "tasks": ["RAG competitor analysis", "Funding advisor", "PDF export", "History dashboard"]},
                {"theme": "Polish & Deploy", "tasks": ["Pitch deck generator", "Framer Motion animations", "Deploy to Vercel + Render", "Final testing & demo"]}
            ],
            "milestones_30": [
                "Working MVP with Granite API",
                "All 8 blueprint sections functional",
                "PDF export live",
                "Deployed and accessible via URL"
            ],
            "metrics": [
                "Blueprint generated in < 15 seconds",
                "PDF renders correctly on all browsers",
                "API response time < 3s at p95",
                "Zero unhandled exceptions in production"
            ]
        })
    if '"pitch_deck"' in prompt or 'pitch' in prompt.lower():
        return json.dumps({
            "problem": f"Entrepreneurs building {idea[:60]} struggle to get structured, actionable business guidance quickly.",
            "solution": "IdeaForge AI uses IBM Granite to generate a complete startup blueprint — covering market, revenue, funding, and tech — in 60 seconds.",
            "market": "₹5,400 Cr+ Indian startup support market, growing 40% YoY. 1.1 Lakh registered startups on Startup India portal.",
            "business_model": "Freemium SaaS: free tier (3 blueprints/month) → Pro ₹999/month → Enterprise white-label for incubators.",
            "revenue": "Year 1: ₹25 Lakh ARR (500 Pro users). Year 2: ₹2 Cr ARR (incubator partnerships). Year 3: ₹10 Cr ARR (API licensing).",
            "vision": "Become the #1 AI co-founder platform in South Asia — empowering 1 million entrepreneurs by 2028 in 10 languages."
        })
    return json.dumps({"result": f"Generated response for: {idea}"})
