"""
Blueprint generation service — builds structured prompts for IBM Granite
and assembles the full blueprint from section-by-section responses.
"""
import asyncio
from services.granite import ask_granite, extract_json


SECTION_PROMPTS = {
    "overview": """You are a startup advisor. Given the startup idea below, generate a JSON with keys:
name, tagline, pitch, problem, solution, target_users, uvp

Startup idea: {idea}

Return ONLY valid JSON, no explanation.""",

    "market": """You are a market analyst. Given the startup idea below, generate a JSON with keys:
tam, sam, som, trends (array of strings), growth_opportunities

Startup idea: {idea}

Return ONLY valid JSON.""",

    "revenue": """You are a business model expert. Given the startup idea below, generate a JSON with keys:
models (array), costs (array), partners (array), channels (array)

Startup idea: {idea}

Return ONLY valid JSON.""",

    "funding": """You are an Indian startup funding advisor. Given the idea, list relevant Indian & global funding sources.
Return JSON with keys: options (array of: name, type, amount, description), tips (array)

Startup idea: {idea}

Return ONLY valid JSON.""",

    "competitors": """You are a competitive intelligence analyst. Analyze competitor landscape using knowledge of
Startup India, Y Combinator, TechCrunch articles, and funding guides.
Return JSON with keys: overview, competitors (array of: name, description, threat, weakness), advantage

Startup idea: {idea}

Return ONLY valid JSON.""",

    "techstack": """You are a senior software architect. Suggest the ideal tech stack for this startup.
Return JSON with keys: frontend (array), backend (array), database (array), ai (array), deployment (array), ibm (array), rationale

Startup idea: {idea}

Return ONLY valid JSON.""",

    "mvp": """You are an agile project manager. Create a 4-week MVP roadmap.
Return JSON with keys:
weeks (array of: theme, tasks[array]), milestones_30 (array), metrics (array)

Startup idea: {idea}

Return ONLY valid JSON.""",

    "pitch_deck": """You are a pitch deck expert. Create a 6-slide pitch deck outline.
Return JSON with keys: problem, solution, market, business_model, revenue, vision

Startup idea: {idea}

Return ONLY valid JSON.""",
}


def generate_section(section: str, idea: str) -> dict:
    prompt = SECTION_PROMPTS[section].format(idea=idea)
    raw = ask_granite(prompt, max_tokens=800)
    return extract_json(raw) or {}


async def generate_full_blueprint(idea: str) -> dict:
    """Run all sections concurrently using asyncio thread pool."""
    loop = asyncio.get_event_loop()
    sections = list(SECTION_PROMPTS.keys())

    tasks = [
        loop.run_in_executor(None, generate_section, section, idea)
        for section in sections
    ]
    results = await asyncio.gather(*tasks)

    return {
        "overview": results[0],
        "market": results[1],
        "revenue": results[2],
        "funding": results[3],
        "competitors": results[4],
        "techstack": results[5],
        "mvp": results[6],
        "pitch_deck": results[7],
    }
