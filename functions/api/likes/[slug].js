// Like counter API for blog posts (Cloudflare Pages Functions + KV binding "LIKES").
// GET  /api/likes/:slug            -> { slug, count }
// POST /api/likes/:slug {action}   -> { slug, count }  action: "like" | "unlike"
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,80}$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export async function onRequest(context) {
  const { request, params, env } = context;
  const slug = params.slug;
  if (!SLUG_RE.test(slug)) return json({ error: "bad slug" }, 400);
  if (!env.LIKES) return json({ slug, count: 0 });
  const key = "likes:" + slug;
  const current = parseInt((await env.LIKES.get(key)) || "0", 10) || 0;

  if (request.method === "GET") return json({ slug, count: current });

  if (request.method === "POST") {
    const origin = request.headers.get("origin");
    if (origin) {
      try {
        if (new URL(origin).host !== new URL(request.url).host) {
          return json({ error: "forbidden" }, 403);
        }
      } catch {
        return json({ error: "forbidden" }, 403);
      }
    }
    let action = "like";
    try {
      const body = await request.json();
      if (body && body.action === "unlike") action = "unlike";
    } catch {}
    const next = action === "like" ? current + 1 : Math.max(0, current - 1);
    await env.LIKES.put(key, String(next));
    return json({ slug, count: next });
  }

  return json({ error: "method not allowed" }, 405);
}
