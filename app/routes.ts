import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("home.tsx"),
  route("archive/2026", "archive/2026/page.tsx"),
] satisfies RouteConfig;
