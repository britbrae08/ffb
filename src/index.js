import {forest} from "./forest.js";
export {StewardshipForest} from "./forest.js";
import { registerWithWorkspace } from "./registration-workspace.js";

export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/api/forest") return forest(request, env);
  if (url.pathname === "/api/register" && request.method === "POST") return registerWithWorkspace(request, env);
  if (["/blueprint", "/blueprint/", "/blueprint/index.html", "/assets/financial-freedom-blueprint.pdf"].includes(url.pathname)) return Response.redirect(new URL("/welcome/", request.url).href, 302);
  if (url.pathname.startsWith("/api/")) return new Response("Not found", {status:404});
  return env.ASSETS.fetch(request);
 }
};
