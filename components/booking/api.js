export async function call(path, data) {
  try {
    const r = await fetch(`/api/bk/${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data || {}) });
    const j = await r.json().catch(() => ({}));
    return r.ok ? j : { error: j.error || "Something went wrong. Please try again.", signedOut: r.status === 401 };
  } catch { return { error: "No connection. Please try again." }; }
}
export const money = (c) => `$${((c || 0) / 100).toFixed((c || 0) % 100 ? 2 : 0)}`;
