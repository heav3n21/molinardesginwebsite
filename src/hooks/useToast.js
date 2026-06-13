import { useState, useCallback, useRef } from 'react'

/**
 * Returns { visible, show } where:
 *   - visible: boolean — whether the toast is currently shown
 *   - show(duration?): triggers the toast for `duration` ms (default 3000)
 */
export function useToast(duration = 3000) {
  const [visible, setVisible] = useState(false)
  const timerRef = useRef(null)

  const show = useCallback(() => {
    setVisible(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), duration)
  }, [duration])

  return { visible, show }
}
