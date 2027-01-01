/** Geometry of the MOZ FINANCE mark, redrawn from the original logo (340 × 330 grid). */
export const markPaths = {
  check:
    'M71.2 38.3L170.3 117.5 292 22.4 320.2 58.5 170 176.2 40.7 72.8A154 154 0 0 1 71.2 38.3Z',
  ring: 'M32.2 87.6A154 154 0 1 0 308.9 90L271.5 119.7A108 108 0 1 1 69.4 117.2Z',
  half: 'M32.2 87.6A154 154 0 0 0 170 310.5V264.5A108 108 0 0 1 69.4 117.2Z',
} as const;

export const markDot = { cx: 170, cy: 39.8, r: 26 } as const;

/** Centre line of the ring, from the top anticlockwise: the order in which the ring is drawn. */
export const ringSweep = 'M170 25.5A131 131 0 0 0 170 287.5A131 131 0 0 0 170 25.5';

/** Tight bounds of the mark inside its grid. */
export const markViewBox = '13 12 314 302';

export type MarkStage = 'dot' | 'half' | 'ring' | 'complete';
