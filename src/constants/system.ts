import type { ForcedState } from "@/components/atoms";

/** /system: one row per state; undefined is the live row. */
export const FORCED_STATES: (ForcedState | undefined)[] = [undefined, "hover", "focus", "active"];
