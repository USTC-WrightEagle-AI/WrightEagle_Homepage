import type { Config } from "@react-router/dev/config";

const basename = process.env.SITE_BASENAME ?? "/";

export default {
  basename,
  ssr: false,
  async prerender() {
    return ["/", "/archive/2026/"];
  },
} satisfies Config;
