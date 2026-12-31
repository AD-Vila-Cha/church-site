import { flag } from "flags/next";
import { vercelAdapter } from "@flags-sdk/vercel";

// VERCEL is set automatically on Vercel deployments.
// VERCEL_OIDC_TOKEN / FLAGS come from `vercel env pull` or an SDK key.
// With any of them, use the real Vercel flags; otherwise fall back locally.
const hasVercelFlags =
  process.env.VERCEL || process.env.VERCEL_OIDC_TOKEN || process.env.FLAGS;

// No credentials means we can't ask Vercel, so use static fallbacks.
// mvp: on in dev, off in production builds — never expose gated sections
// because configuration is missing.
// privacy: on — the policy is independent of the MVP and already live
// in production (it can ship on the coming-soon page first).
const source = hasVercelFlags
  ? { adapter: vercelAdapter }
  : { decide: async () => process.env.NODE_ENV === "development" };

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
  ...(hasVercelFlags
    ? { adapter: vercelAdapter }
    : { decide: async () => true }),
});
