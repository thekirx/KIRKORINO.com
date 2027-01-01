import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** Hydrates with the year the page was built, then shows the visitor's, so it never goes stale. */
export function CurrentYear() {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => __BUILD_YEAR__)
}
