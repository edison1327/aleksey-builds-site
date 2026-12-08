import { describe, expect, it } from "vitest";
import { oauthReturnPath } from "./oauth-return-path";

describe("return path after sign-in", () => {
  it("keeps a path of this site with its query, so the authorization survives the login", () => {
    expect(oauthReturnPath("/.lovable/oauth/consent?authorization_id=abc")).toBe("/.lovable/oauth/consent?authorization_id=abc");
    expect(oauthReturnPath("/mi-trabajo")).toBe("/mi-trabajo");
  });

  it("sends anything pointing outside the site to the start page", () => {
    for (const value of ["//evil.com", "https://evil.com", "/\\evil.com", "/a\nb", "mi-trabajo", "", null, undefined]) {
      expect(oauthReturnPath(value)).toBe("/");
    }
  });
});
