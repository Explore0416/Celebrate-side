// 自定义域名反代：celebrate.lightning-team.top（主域名）
// 旧域名 christmas.lightning-team.top 自动路由到新域名，两个域名都指向同一个 Pages 项目
// 同账号 Worker Custom Domain，稳定绑定，不受 Pages 部署影响
const UPSTREAM = "christmas-tree-bub.pages.dev";
const PRIMARY = "celebrate.lightning-team.top";
const LEGACY = "christmas.lightning-team.top";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // 旧域名的页面请求 308 到新域名（保留路径与参数）；/api/* 直接反代，避免跨源请求
    if (url.hostname === LEGACY && !url.pathname.startsWith("/api/")) {
      const target = new URL(url.pathname + url.search, "https://" + PRIMARY);
      return new Response(null, {
        status: 308,
        headers: {
          location: target.toString(),
          "access-control-allow-origin": "*",
          "cache-control": "no-store",
        },
      });
    }

    url.hostname = UPSTREAM;
    const upstream = await fetch(new Request(url, request), {
      cf: { cacheEverything: false },
    });
    const headers = new Headers(upstream.headers);
    headers.set("access-control-allow-origin", "*");
    return new Response(upstream.body, {
      status: upstream.status,
      headers,
    });
  },
};
