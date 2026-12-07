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

Run the tests:

```sh
node --test
```

## Contributions

Report reproducible issues, include expected behavior, and accompany behavior changes with tests. Keep changes small and focused.

Maintained by [Ahsan / UltraOP](https://github.com/Ahsan3944).
