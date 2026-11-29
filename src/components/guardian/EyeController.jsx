import { useEyeController } from './useEyeController'

/**
 * Eye behavior state machine provider (render-prop).
 */
export default function EyeController({
  children,
  enabled = true,
  reducedMotion = false,
}) {
  const state = useEyeController({ enabled, reducedMotion })
  return children(state)
}
