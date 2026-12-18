// Telegram Bot API relay for Vercel Edge Middleware.
// Proxies every request path to https://api.telegram.org (e.g. /bot<TOKEN>/getMe).
export const config = { matcher: "/:path*" };

const apiBase = "https://api.telegram.org";

export default async function middleware(request) {
  const url = new URL(request.url);
  const upstream = apiBase + url.pathname + url.search;

  const headers = new Headers();
  headers.set("content-type", request.headers.get("content-type") || "application/json");
  const body = ["GET", "HEAD"].includes(request.method)
    ? undefined
    : await request.arrayBuffer();

  const resp = await fetch(upstream, { method: request.method, headers, body });
  const ct = resp.headers.get("content-type") || "application/json";
  return new Response(resp.body, {
    status: resp.status,
    headers: { "content-type": ct },
  });
}
