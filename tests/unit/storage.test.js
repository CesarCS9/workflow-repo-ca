import { saveUser, getUsername } from "../../js/utils/storage.js";

describe("getUsername", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns the correct user object in storage", () => {
    saveUser({ data: { name: "Cesar" } });
    expect(getUsername()).toBe("Cesar");
  });

  it("returns null when no user is saved in storage", () => {
    expect(getUsername()).toBe(null);
  });
});
