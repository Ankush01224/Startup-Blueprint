from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.blueprint import generate_full_blueprint
from services.history import save_blueprint

router = APIRouter()


class GenerateRequest(BaseModel):
    idea: str


@router.post("/generate")
async def generate(req: GenerateRequest):
    if not req.idea.strip():
        raise HTTPException(status_code=422, detail="Startup idea cannot be empty.")
    if len(req.idea) > 2000:
        raise HTTPException(status_code=422, detail="Idea is too long (max 2000 chars).")

    blueprint = await generate_full_blueprint(req.idea)
    save_blueprint(req.idea, blueprint)
    return blueprint
