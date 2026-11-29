/**
 * Maps guardian modes → drawable expression parameters.
 * Modes: idle | attention | warning | critical | success
 */
export const EXPRESSIONS = {
  idle: {
    openBias: 1,
    browRaise: 0,
    dilate: 1,
  },
  attention: {
    openBias: 1.04,
    browRaise: 0.45,
    dilate: 1.02,
  },
  warning: {
    openBias: 1.1,
    browRaise: 0.7,
    dilate: 1.06,
  },
  critical: {
    openBias: 1.16,
    browRaise: 1,
    dilate: 1.12,
  },
  success: {
    openBias: 0.94,
    browRaise: 0.15,
    dilate: 0.96,
  },
}

export function expressionForMode(mode) {
  return EXPRESSIONS[mode] || EXPRESSIONS.idle
}
