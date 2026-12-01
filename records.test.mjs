import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("相同旧码覆盖细分两类且只有 N 的新表已生效。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.equal(records.legacy.book['1'].length,2);
  assert.equal(records.events[1].regions.length,1);
  assert.equal(records.events[4].code,records.events[2].code);
});
