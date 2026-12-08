import { describe, expect, it } from "vitest";
import { applyFavicon } from "./useSiteFavicon";

const page = (head: string) => new DOMParser().parseFromString(`<html><head>${head}</head></html>`, "text/html");

describe("browser tab icon", () => {
  it("repoints every icon link of the page at the uploaded icon", () => {
    const doc = page('<link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/favicon.png">');
    applyFavicon("https://example.com/new.png?v=2", doc);
    const hrefs = [...doc.head.querySelectorAll("link")].map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual(["https://example.com/new.png?v=2", "https://example.com/new.png?v=2"]);
  });

  it("keeps the built-in icon when the panel has none", () => {
    const doc = page('<link rel="icon" href="/favicon.png">');
    applyFavicon(null, doc);
    expect(doc.head.querySelector("link")?.getAttribute("href")).toBe("/favicon.png");
  });
});
