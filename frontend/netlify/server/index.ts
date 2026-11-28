import type { Config } from "@netlify/server";
import { desc, eq } from "drizzle-orm";
import { db } from "../../db/index.ts";
import { blueprints } from "../../db/schema.ts";
import { generateFullBlueprint } from "./blueprint.ts";

const json = (data: unknown, status = 200) => Response.json(data, { status });
const error = (detail: string, status: number) => json({ detail }, status);

export default async (req: Request) => {
  const { pathname } = new URL(req.url);
  const path = pathname.replace(/\/+$/, "");

  try {
    if (path === "/api/health" && req.method === "GET") {
      return json({ status: "healthy" });
    }

    if (path === "/api/generate" && req.method === "POST") {
      let body: { idea?: unknown };
      try {
        body = await req.json();
      } catch {
        return error("Invalid JSON body.", 400);
      }
      const idea = typeof body.idea === "string" ? body.idea : "";
      if (!idea.trim()) return error("Startup idea cannot be empty.", 422);
      if (idea.length > 2000) return error("Idea is too long (max 2000 chars).", 422);

      const blueprint = await generateFullBlueprint(idea.trim());
      try {
        await db.insert(blueprints).values({ id: crypto.randomUUID(), idea: idea.trim(), blueprint });
      } catch (err) {
        console.error("[history] Failed to save blueprint:", err);
      }
      return json(blueprint);
    }

    if (path === "/api/history" && req.method === "GET") {
      const rows = await db.select().from(blueprints).orderBy(desc(blueprints.createdAt)).limit(50);
      return json(
        rows.map((r) => ({ id: r.id, idea: r.idea, blueprint: r.blueprint, createdAt: r.createdAt.toISOString() })),
      );
    }

    const match = path.match(/^\/api\/history\/([^/]+)$/);
    if (match && req.method === "DELETE") {
      const deleted = await db
        .delete(blueprints)
        .where(eq(blueprints.id, decodeURIComponent(match[1])))
        .returning({ id: blueprints.id });
      if (deleted.length === 0) return error("Blueprint not found.", 404);
      return json({ deleted: true });
    }

    return error("Not found.", 404);
  } catch (err) {
    console.error("[api] Unhandled error:", err);
    return error("Internal server error.", 500);
  }
};

export const config: Config = {
  path: "/api/*",
};
