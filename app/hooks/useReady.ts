import { useSyncExternalStore } from 'react'

const never = () => () => {}

// False in the server's HTML, true once React is listening. Clicks before that are lost.
export const useReady = () => useSyncExternalStore(never, () => true, () => false)
