export async function onRequestGet({ env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding missing" }, { status: 500 });
    }
    const { results } = await env.DB.prepare(
      "SELECT id, data_json, is_deleted, updated_at FROM custom_products"
    ).all();
    const products = (results || []).map((r) => {
      let data = {};
      try {
        data = JSON.parse(r.data_json || "{}");
      } catch (_) {}
      return {
        id: r.id,
        isDeleted: Boolean(r.is_deleted),
        data,
        updatedAt: r.updated_at
      };
    });
    return Response.json({ ok: true, products });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function onRequestPut({ request, env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding missing" }, { status: 500 });
    }
    const body = await request.json();
    if (!body || !body.id) {
      return Response.json({ ok: false, error: "Missing product id" }, { status: 400 });
    }
    const now = new Date().toISOString();
    const isDeleted = body.isDeleted ? 1 : 0;
    const dataJson = JSON.stringify(body.product || body);

    await env.DB.prepare(
      `INSERT INTO custom_products (id, data_json, is_deleted, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         data_json = excluded.data_json,
         is_deleted = excluded.is_deleted,
         updated_at = excluded.updated_at`
    ).bind(String(body.id), dataJson, isDeleted, now).run();

    return Response.json({ ok: true, id: body.id });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
