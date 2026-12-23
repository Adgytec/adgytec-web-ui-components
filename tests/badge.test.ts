import assert from "node:assert/strict";
import { test } from "node:test";
import { getBadgeLabel } from "../src/components/Badge/Badge/getBadgeLabel.ts";

test("a badge without a count is a dot", () => {
    assert.equal(getBadgeLabel(), undefined);
    assert.equal(getBadgeLabel(undefined, 10), undefined);
});

test("a badge shows its count, and a + from the limit on", () => {
    assert.equal(getBadgeLabel(0), "0");
    assert.equal(getBadgeLabel(999), "999");
    assert.equal(getBadgeLabel(1000), "999+");
    assert.equal(getBadgeLabel(9, 10), "9");
    assert.equal(getBadgeLabel(10, 10), "9+");
    assert.equal(getBadgeLabel(5000, 9999), "999+");
});
