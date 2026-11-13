from fastapi import APIRouter, HTTPException
from services.history import get_all_blueprints, delete_blueprint

router = APIRouter()


@router.get("/history")
def list_history():
    return get_all_blueprints()


@router.delete("/history/{blueprint_id}")
def remove_history(blueprint_id: str):
    deleted = delete_blueprint(blueprint_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Blueprint not found.")
    return {"deleted": True}
