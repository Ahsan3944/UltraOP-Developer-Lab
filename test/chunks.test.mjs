import test from "node:test";
import assert from "node:assert/strict";
import { blockToChunk } from "../src/chunks.mjs";

test("origin and positive boundaries", () => {
  assert.deepEqual(blockToChunk(0, 0), {chunkX:0,chunkZ:0,localX:0,localZ:0});
  assert.deepEqual(blockToChunk(15, 16), {chunkX:0,chunkZ:1,localX:15,localZ:0});
});
test("negative boundaries use floor division", () => {
  assert.deepEqual(blockToChunk(-1, -16), {chunkX:-1,chunkZ:-1,localX:15,localZ:0});
  assert.deepEqual(blockToChunk(-17, 31), {chunkX:-2,chunkZ:1,localX:15,localZ:15});
});
test("round-trip across positive and negative chunks", () => {
  for (let x=-65;x<=65;x++) for (let z=-65;z<=65;z++) {
    const r=blockToChunk(x,z);
    assert.ok(r.localX>=0 && r.localX<16 && r.localZ>=0 && r.localZ<16);
    assert.equal(r.chunkX*16+r.localX,x);
    assert.equal(r.chunkZ*16+r.localZ,z);
  }
});
test("rejects invalid coordinates", () => {
  for (const x of [NaN, Infinity, 1.5, "16", Number.MAX_SAFE_INTEGER+1]) {
    assert.throws(()=>blockToChunk(x,0), TypeError);
    assert.throws(()=>blockToChunk(0,x), TypeError);
  }
});
