export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const target = "https://myhome-sg.onrender.com" + url.pathname + url.search;
      const resp = await fetch(target, {
        method: request.method,
        headers: request.headers,
        body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
        redirect: "manual",
      });
      if (url.pathname === "/sub") {
        const text = await resp.text();
        let link = "";
        try { link = atob(text.trim()); } catch (e) { link = text; }
        link = link.replaceAll("myhome-sg.onrender.com", url.host).replace("#MyNode", "#MyNode-CF");
        return new Response(btoa(link), { headers: { "content-type": "text/plain" } });
      }
      return resp;
    } catch (e) {
      return new Response("ERR:" + (e && e.message ? e.message : String(e)), { status: 502 });
    }
  },
};
























