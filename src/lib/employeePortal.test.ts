import { describe, expect, it } from "vitest";
import { leaveDays, leaveRequestError, safeNextPath } from "./employeePortal";

const base = { leaveType: "vacation", startDate: "2026-12-10", endDate: "2026-12-12", reason: "" };

describe("leaveRequestError", () => {
  it("accepts a request from today onwards with an ordered range", () => {
    expect(leaveRequestError(base, "2026-12-08")).toBeNull();
    expect(leaveDays(base.startDate, base.endDate)).toBe(3);
  });

  it("rejects a range that ends before it starts, a past start and a missing date", () => {
    expect(leaveRequestError({ ...base, endDate: "2026-12-09" }, "2026-12-08")).toMatch(/fin/);
    expect(leaveRequestError({ ...base, startDate: "2026-12-01" }, "2026-12-08")).toMatch(/anterior a hoy/);
    expect(leaveRequestError({ ...base, endDate: "" }, "2026-12-08")).toMatch(/fecha/);
  });

  it("rejects an unknown leave type", () => {
    expect(leaveRequestError({ ...base, leaveType: "otro" }, "2026-12-08")).toMatch(/tipo/);
  });
});

describe("safeNextPath", () => {
  it("only returns paths of this site", () => {
    expect(safeNextPath("/mi-trabajo")).toBe("/mi-trabajo");
    expect(safeNextPath("//evil.com")).toBeNull();
    expect(safeNextPath("https://evil.com")).toBeNull();
    expect(safeNextPath(null)).toBeNull();
  });
});
