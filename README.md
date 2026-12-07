# UltraOP Developer Lab

[![Node.js tests](https://github.com/Ahsan3944/UltraOP-Developer-Lab/actions/workflows/tests.yml/badge.svg)](https://github.com/Ahsan3944/UltraOP-Developer-Lab/actions/workflows/tests.yml)

A small development workspace for practical, dependency-free Minecraft creator utilities.

## Chunk coordinate utility

Converts integer block X/Z positions to chunk coordinates and block offsets within the chunk. Handles negative coordinates correctly.

Requires Node.js 22 or newer.

```js
import { blockToChunk } from "./src/chunks.mjs";
console.log(blockToChunk(-17, 31));
// { chunkX: -2, chunkZ: 1, localX: 15, localZ: 15 }
```

### Input validation and chunk boundaries

`blockToChunk(x, z)` accepts JavaScript numbers that are safe integers. Fractional positions, numeric strings, NaN, Infinity, and unsafe integers throw a `TypeError`. The function does not enforce Minecraft's world border or dimension-specific limits; callers must check those separately.

Each chunk spans 16 blocks along X and Z. Chunk coordinates use floor division (`Math.floor(coordinate / 16)`), not truncation toward zero. The local block offset is always between 0 and 15.

| Block X | Chunk X | Local X |
| ---: | ---: | ---: |
| -17 | -2 | 15 |
| -16 | -1 | 0 |
| -1 | -1 | 15 |
| 0 | 0 | 0 |
| 15 | 0 | 15 |
| 16 | 1 | 0 |

The same rules apply independently to Z.

For decimal player positions, explicitly floor the finite numeric inputs before calling the integer-only utility:

```js
const playerX = -1.5;
const playerZ = 16.9;
if (!Number.isFinite(playerX) || !Number.isFinite(playerZ)) {
  throw new TypeError("Player positions must be finite numbers.");
}
console.log(blockToChunk(Math.floor(playerX), Math.floor(playerZ)));
// { chunkX: -1, chunkZ: 1, localX: 14, localZ: 0 }
```

Passing `blockToChunk(-1.5, 0)` directly throws a TypeError; rounding is deliberately the caller's responsibility.

Run the tests:

```sh
node --test
```

## Contributions

Report reproducible issues, include expected behavior, and accompany behavior changes with tests. Keep changes small and focused.

Maintained by [Ahsan / UltraOP](https://github.com/Ahsan3944).
