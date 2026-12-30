import { flag } from "flags/next";
import { vercelAdapter } from "@flags-sdk/vercel";

// Checks if we are on either Vercel production and preview deployments or a local development environment
const source = process.env.VERCEL
  ? { adapter: vercelAdapter }
  : { decide: async () => true };

export const mvpFlag = flag<boolean>({
  key: "mvp",
  description:
    "Show the MVP homepage sections (Quem somos, A nossa história, ...) — hidden until full site launch",
  ...source,
});

// Separate from `mvp` so the privacy policy can go live on the coming-soon page before the MVP launch.
export const privacyFlag = flag<boolean>({
  key: "privacy",
  description:
    "Show the privacy policy page and its footer link, on both the coming-soon page and the MVP",
  ...source,
});
