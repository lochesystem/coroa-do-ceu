import { archHeights, heights, forest, blocks, spawn, ships, cells, spacing } from '../sim.js'
import { writeFileSync } from 'node:fs'
writeFileSync(
  'bay-input.json',
  JSON.stringify({
    archHeights,
    heights: Array.from(heights),
    forest,
    blocks,
    ships,
    spawn: Array.from({ length: 8 }, (_, i) => spawn(i)),
    cells,
    spacing,
  }),
)
