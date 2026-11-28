import { privacyFlag } from "@/flags";

// The privacy policy is public on its own flag, independent of the MVP launch.
// (Not in `flags.ts`: the flags discovery route exports every export of that file.)
export async function isPrivacyPolicyVisible() {
  return privacyFlag();
}
