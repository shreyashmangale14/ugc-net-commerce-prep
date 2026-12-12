import { getStore } from "@netlify/blobs";
// Stores one JSON progress blob per private sync code.
export default async (req) => {
  const url = new URL(req.url);
  const key = (url.searchParams.get("k") || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const H = { "content-type": "application/json", "cache-control": "no-store" };
  if (key.length < 12 || key.length > 64) return new Response(JSON.stringify({ error: "bad code" }), { status: 400, headers: H });
  const store = getStore("progress");
  if (req.method === "GET") {
    const v = await store.get(key);
    return new Response(v || "null", { headers: H });
  }
  if (req.method === "PUT" || req.method === "POST") {
    const body = await req.text();
    if (body.length > 3000000) return new Response(JSON.stringify({ error: "too large" }), { status: 413, headers: H });
    try { const j = JSON.parse(body); if (!j || typeof j !== "object") throw 0; } catch (e) { return new Response(JSON.stringify({ error: "bad json" }), { status: 400, headers: H }); }
    await store.set(key, body);
    return new Response(JSON.stringify({ ok: true }), { headers: H });
  }
  return new Response(JSON.stringify({ error: "method" }), { status: 405, headers: H });
};
export const config = { path: "/api/sync" };
