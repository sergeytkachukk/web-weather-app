import { getAuthErrorMessage } from "./errors";

describe("getAuthErrorMessage", () => {
  it("maps known Firebase codes", () => {
    expect(getAuthErrorMessage({ code: "auth/invalid-credential" })).toBe(
      "Email or password is incorrect"
    );
    expect(getAuthErrorMessage({ code: "auth/email-already-in-use" })).toBe(
      "An account with this email already exists"
    );
  });

  it("does not leak details of unknown errors", () => {
    const generic = "Something went wrong, please try again";
    expect(getAuthErrorMessage({ code: "auth/internal-secret" })).toBe(generic);
    expect(getAuthErrorMessage(new Error("db password is 123"))).toBe(generic);
    expect(getAuthErrorMessage(null)).toBe(generic);
  });
});
