import { describe, expect, it } from "vitest";
import { initials, loginErrorMessage } from "./access";

describe("loginErrorMessage", () => {
  it("sin acceso", () => expect(loginErrorMessage("ACCESS_DENIED")).toBe("No tenés acceso a la administración de Adoptr."));
  it("otro error", () => expect(loginErrorMessage("UNKNOWN_ERROR")).toBe("No pudimos iniciar sesión. Probá de nuevo."));
});

describe("initials", () => {
  it("nombre y apellido", () => expect(initials("Dolores Dominguez")).toBe("DD"));
  it("un solo nombre", () => expect(initials("dolores")).toBe("D"));
  it("vacío", () => expect(initials("  ")).toBe("?"));
  it("más de dos palabras usa la primera y la última", () => expect(initials("Ana María López")).toBe("AL"));
});
