// TC-1704: more than 15 failing tests across shards. Every test here fails on purpose.
import { test, expect } from '@playwright/test';

for (let i = 1; i <= 20; i++) {
  test(`nightly failure ${String(i).padStart(2, '0')} (fails by design)`, async () => {
    expect(i, 'fails on purpose').toBe(0);
  });
}
