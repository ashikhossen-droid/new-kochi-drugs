function mapRowToOrder(row) {
  let items = [];
  try {
    items = JSON.parse(row.items_json || "[]");
  } catch (_) {
    items = [];
  }
  return {
    id: row.id,
    customerName: row.customer_name,
    phone: row.phone,
    district: row.district,
    address: row.address,
    paymentMethod: row.payment_method,
    onlineTrxId: row.online_trx_id || "",
    onlineSenderNumber: row.online_sender_number || "",
    notes: row.notes || "",
    items,
    subtotal: Number(row.subtotal || 0),
    deliveryFee: Number(row.delivery_fee || 0),
    isFreeDelivery: Boolean(row.is_free_delivery),
    grandTotal: Number(row.grand_total || 0),
    status: row.status,
    statusCode: row.status_code,
    prescriptionName: row.prescription_name || "",
    prescriptionData: row.prescription_data || "",
    createdAt: row.created_at
  };
}

export async function onRequestGet({ env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding missing" }, { status: 500 });
    }
    const { results } = await env.DB.prepare(
      "SELECT * FROM orders ORDER BY created_at DESC LIMIT 200"
    ).all();
    return Response.json({
      ok: true,
      orders: (results || []).map(mapRowToOrder)
    });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function onRequestPost({ request, env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding missing" }, { status: 500 });
    }
    const body = await request.json();
    if (!body || typeof body.id !== "string" || !body.customerName || !body.phone || !Array.isArray(body.items)) {
      return Response.json({ ok: false, error: "Invalid order payload" }, { status: 400 });
    }
    const now = new Date().toISOString();
    await env.DB.prepare(
      `INSERT INTO orders (
        id, customer_name, phone, district, address, payment_method,
        online_trx_id, online_sender_number, notes, items_json,
        subtotal, delivery_fee, is_free_delivery, grand_total,
        status, status_code, prescription_name, prescription_data,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        status = excluded.status,
        status_code = excluded.status_code,
        updated_at = excluded.updated_at`
    ).bind(
      String(body.id).slice(0, 64),
      String(body.customerName).slice(0, 120),
      String(body.phone).slice(0, 30),
      String(body.district || "").slice(0, 160),
      String(body.address || "").slice(0, 400),
      String(body.paymentMethod || "cod").slice(0, 20),
      String(body.onlineTrxId || "").slice(0, 60),
      String(body.onlineSenderNumber || "").slice(0, 30),
      String(body.notes || "").slice(0, 400),
      JSON.stringify(body.items),
      Number(body.subtotal || 0),
      Number(body.deliveryFee || 0),
      body.isFreeDelivery ? 1 : 0,
      Number(body.grandTotal || 0),
      String(body.status || "অর্ডার গ্রহণ করা হয়েছে (Pending)").slice(0, 100),
      String(body.statusCode || "pending").slice(0, 20),
      String(body.prescriptionName || "").slice(0, 150),
      String(body.prescriptionData || ""),
      String(body.createdAt || now).slice(0, 50),
      now
    ).run();

    return Response.json({ ok: true, id: body.id }, { status: 201 });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function onRequestPatch({ request, env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding missing" }, { status: 500 });
    }
    const body = await request.json();
    if (!body || !body.id || !body.statusCode) {
      return Response.json({ ok: false, error: "Missing order id or statusCode" }, { status: 400 });
    }
    await env.DB.prepare(
      "UPDATE orders SET status = ?, status_code = ?, updated_at = ? WHERE id = ?"
    ).bind(
      String(body.status || ""),
      String(body.statusCode),
      new Date().toISOString(),
      String(body.id)
    ).run();

    return Response.json({ ok: true, id: body.id });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function onRequestDelete({ request, env }) {
  try {
    if (!env.DB) {
      return Response.json({ ok: false, error: "D1 binding missing" }, { status: 500 });
    }
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return Response.json({ ok: false, error: "Missing order id" }, { status: 400 });
    }
    await env.DB.prepare("DELETE FROM orders WHERE id = ?").bind(String(id)).run();
    return Response.json({ ok: true, id });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
