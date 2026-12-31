import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { getAriaCurrent } from "../src/components/List/core/getAriaCurrent.ts";
import { getNodeText } from "../src/components/List/core/getNodeText.ts";

test("text of a list item label", () => {
    assert.equal(getNodeText("Alex"), "Alex");
    assert.equal(getNodeText(createElement("span", null, "Alex")), "Alex");
    assert.equal(
        getNodeText(createElement("span", null, "Item ", 2, null, false)),
        "Item 2"
    );
    assert.equal(
        getNodeText(
            createElement(
                "p",
                null,
                createElement("b", { key: "b" }, "Al"),
                "ex"
            )
        ),
        "Alex"
    );
});

test("a label without text has no text value", () => {
    for (const node of [undefined, null, false, "", " ", []]) {
        assert.equal(getNodeText(node), undefined);
    }
});

test("only an item with data-current gets aria-current", () => {
    assert.equal(getAriaCurrent({ "data-current": true }), true);
    assert.equal(getAriaCurrent({ "data-current": undefined }), undefined);
    assert.equal(getAriaCurrent({}), undefined);
});
