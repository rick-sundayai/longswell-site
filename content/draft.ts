// Copy that is not final yet: written by the build, waiting on the positioning
// decision, or waiting on Jaerene's approval. It shows on previews with this
// marker so it is easy to spot, and the build guard (scripts/guard.mjs) fails
// any build that still contains it unless ALLOW_DRAFTS=1. Production never sets
// ALLOW_DRAFTS, so the full site cannot go live with draft copy.
export const DRAFT_MARKER = "[Draft]";

export function draft(text: string): string {
  return `${DRAFT_MARKER} ${text}`;
}
