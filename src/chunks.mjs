/** Convert safe integer Minecraft block coordinates to chunk and local coordinates. */
export function blockToChunk(x, z) {
  if (!Number.isSafeInteger(x) || !Number.isSafeInteger(z)) {
    throw new TypeError("Block coordinates must be safe integers.");
  }
  const chunkX = Math.floor(x / 16);
  const chunkZ = Math.floor(z / 16);
  return { chunkX: chunkX || 0, chunkZ: chunkZ || 0, localX: x - chunkX * 16 || 0, localZ: z - chunkZ * 16 || 0 };
}
