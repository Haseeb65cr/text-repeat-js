import test from "node:test";
import assert from "node:assert/strict";
import { repeatText, countVisible } from "./index.js";

test("puts the separator only between copies", () => {
  assert.equal(repeatText("ha", 3, { separator: " " }), "ha ha ha");
  assert.equal(repeatText("a", 2), "a\na");
});
test("handles 0 and 1", () => {
  assert.equal(repeatText("a", 0), "");
  assert.equal(repeatText("a", 1), "a");
});
test("numbers the copies", () => {
  assert.equal(repeatText("Guest", 2, { numbered: true }), "1. Guest\n2. Guest");
  assert.equal(repeatText("x", 2, { numbered: true, start: 9, pad: 3 }), "009. x\n010. x");
});
test("rejects bad counts and results that are too long", () => {
  assert.throws(() => repeatText("a", -1), RangeError);
  assert.throws(() => repeatText("a", 1.5), RangeError);
  assert.throws(() => repeatText("abc", 100, { maxLength: 50 }), RangeError);
});
test("repeats 100,000 times", () => {
  assert.equal(repeatText("ab", 100_000, { separator: "" }).length, 200_000);
});
test("counts visible characters", () => {
  assert.equal(countVisible("a😀👨‍👩‍👧"), 3);
});
