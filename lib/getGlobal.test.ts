import { expect, test } from "vitest";

import { getGlobal } from "./getGlobal.js";

test("returns the global object", () => {
  expect(getGlobal()).toBe(globalThis);
});
