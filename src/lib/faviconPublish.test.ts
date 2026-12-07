import { describe, expect, it } from "vitest";
import { fitInSquare } from "./faviconPublish";

describe("site icon", () => {
  it("fits a wide logo into the square without stretching it", () => {
    expect(fitInSquare(2802, 1767, 192)).toEqual({ x: 0, y: 36, w: 192, h: 121 });
  });

  it("fits a tall logo centred horizontally", () => {
    expect(fitInSquare(100, 200, 192)).toEqual({ x: 48, y: 0, w: 96, h: 192 });
  });
});
