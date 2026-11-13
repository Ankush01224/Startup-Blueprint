"""
Simple in-memory + optional MongoDB history store.
"""
from datetime import datetime, timezone
from typing import Optional
import uuid

# In-memory fallback
_in_memory: list[dict] = []

_db = None


def _get_collection():
    global _db
    if _db is None:
        try:
            from config import MONGODB_URI, MONGODB_DB
            from pymongo import MongoClient
            client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=2000)
            client.server_info()
            _db = client[MONGODB_DB]["blueprints"]
        except Exception:
            _db = False
    return _db if _db else None


def save_blueprint(idea: str, blueprint: dict) -> dict:
    entry = {
        "id": str(uuid.uuid4()),
        "idea": idea,
        "blueprint": blueprint,
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }
    col = _get_collection()
    if col is not None:
        col.insert_one({**entry, "_id": entry["id"]})
    else:
        _in_memory.insert(0, entry)
        if len(_in_memory) > 50:
            _in_memory.pop()
    return entry


def get_all_blueprints() -> list[dict]:
    col = _get_collection()
    if col is not None:
        return list(col.find({}, {"_id": 0}).sort("createdAt", -1).limit(50))
    return _in_memory[:50]


def delete_blueprint(blueprint_id: str) -> bool:
    col = _get_collection()
    if col is not None:
        result = col.delete_one({"id": blueprint_id})
        return result.deleted_count > 0
    global _in_memory
    before = len(_in_memory)
    _in_memory = [b for b in _in_memory if b["id"] != blueprint_id]
    return len(_in_memory) < before
