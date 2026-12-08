import { describe, expect, it } from "vitest";
import { DEFAULT_PRIVACY_MARKDOWN, footerCertifications, normalizeCertifications, resolvePrivacyContent } from "./legalContent";

describe("footer certifications", () => {
  it("shows the saved list when the strip is visible", () => {
    expect(footerCertifications({ certifications: ["ISO 9001", "ISO 14001"], certifications_visible: true })).toEqual(["ISO 9001", "ISO 14001"]);
  });

  it("shows nothing when the strip is hidden or the list is empty", () => {
    expect(footerCertifications({ certifications: ["ISO 9001"], certifications_visible: false })).toEqual([]);
    expect(footerCertifications({ certifications: [], certifications_visible: true })).toEqual([]);
  });

  it("drops blanks and repeated names", () => {
    expect(normalizeCertifications([" ISO 9001 ", "", "iso 9001", 5, "ISO 45001"])).toEqual(["ISO 9001", "ISO 45001"]);
  });
});

describe("privacy policy text", () => {
  it("uses the text saved in the panel, and the default while there is none", () => {
    expect(resolvePrivacyContent("## Mi política")).toBe("## Mi política");
    expect(resolvePrivacyContent("   ")).toBe(DEFAULT_PRIVACY_MARKDOWN);
    expect(resolvePrivacyContent(null)).toBe(DEFAULT_PRIVACY_MARKDOWN);
  });
});
