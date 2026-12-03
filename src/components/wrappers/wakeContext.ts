import { createContext, useContext } from "react";

/** True once the surrounding Wake refresh reaches Drawn. Outside a Wake refresh: undefined. */
export const WakeDrawnContext = createContext<boolean | undefined>(undefined);

export function useWakeDrawn() {
  return useContext(WakeDrawnContext);
}
