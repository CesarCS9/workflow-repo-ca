import { isActivePath } from "../../js/utils/userInterface.js";

describe("isActivePath", () => {
  it("returns true when the current path matches the href exactly", () => {
    expect(isActivePath("/login/", "/login/")).toBe(true);
  });

  it("returns true for the root path when the current path is / or /index.html", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/", "/index.html")).toBe(true);
  });

  it("returns true when the current path includes the href", () => {
    expect(isActivePath("/login/", "/login/index.html")).toBe(true);
  });

  it("returns false when the paths do not match", () => {
    expect(isActivePath("/login/", "/register/")).toBe(false);
    expect(isActivePath("/", "/venue/")).toBe(false);
  });
});
