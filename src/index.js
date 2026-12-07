import { registerWithWorkspace } from "./registration-workspace.js";

export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/api/register" && request.method === "POST") return registerWithWorkspace(request, env);
  if (url.pathname.startsWith("/api/")) return new Response("Not found", {status:404});
  return env.ASSETS.fetch(request);
 }
};
