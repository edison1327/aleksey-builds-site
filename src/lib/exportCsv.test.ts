import { describe, expect, it } from "vitest";
import { csvCell } from "./exportCsv";

describe("CSV cells", () => {
  it("shows text that starts like a formula as plain text", () => {
    expect(csvCell("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(csvCell("+51 999")).toBe("'+51 999");
    expect(csvCell(" @cmd")).toBe("' @cmd");
    expect(csvCell("-2+3")).toBe("'-2+3");
  });

  it("leaves ordinary text and real numbers as they are", () => {
    expect(csvCell("Ana Pérez")).toBe("Ana Pérez");
    expect(csvCell(-25)).toBe("-25");
    expect(csvCell('a "b", c')).toBe('"a ""b"", c"');
    expect(csvCell(null)).toBe("");
  });
});
