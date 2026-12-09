export async function onRequestGet({ request, env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding missing" }, { status: 500 });
    }
    const url = new URL(request.url);
    const countRow = await env.DB.prepare("SELECT COUNT(*) AS total FROM medicines_catalog").first();
    const total = countRow?.total ?? 0;

    if (url.searchParams.get("count") === "1") {
      return Response.json({ ok: true, total });
    }

    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get("limit") || "50", 10)));
    const offset = (page - 1) * limit;

    const { results } = await env.DB.prepare(
      "SELECT id, brand_name, generic_name, manufacturer, category, form, price_per_piece, price_per_strip, discount_percent, stock, image_url, updated_at FROM medicines_catalog LIMIT ? OFFSET ?"
    ).bind(limit, offset).all();

    return Response.json({
      ok: true,
      total,
      page,
      limit,
      products: results || []
    });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
