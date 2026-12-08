export async function onRequestGet({ env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding (DB) not configured" }, { status: 500 });
    }
    const row = await env.DB.prepare("SELECT 1 AS alive").first();
    return Response.json({
      ok: Boolean(row && row.alive === 1),
      database: "cloudflare-d1",
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return Response.json({ ok: false, error: err.message || "D1 query failed" }, { status: 500 });
  }
}
