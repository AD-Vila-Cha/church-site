import { flag } from "flags/next";
import { vercelAdapter } from "@flags-sdk/vercel";

export const mvpFlag = flag<boolean>({
  key: "mvp",
  description:
    "Show the MVP homepage sections (Quem somos, A nossa história, ...) — hidden until full site launch",
  adapter: vercelAdapter,
});

// Separate from `mvp` so the privacy policy can go live on the coming-soon page before the MVP launch.
export const privacyFlag = flag<boolean>({
  key: "privacy",
  description:
    "Show the privacy policy page and its footer link, on both the coming-soon page and the MVP",
  adapter: vercelAdapter,
});
