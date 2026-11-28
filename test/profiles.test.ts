import { test } from "node:test";
import * as assert from "node:assert";
import { deepMerge } from "../src/profiles";

test("deepMerge copies nested values", () => {
  assert.deepStrictEqual(deepMerge({ a: { b: 1 } }, { a: { c: 2 } }), { a: { b: 1, c: 2 } });
});
