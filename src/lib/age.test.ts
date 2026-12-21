import { describe, expect, it } from "vitest";
import { birthMonthToAge, formatAge } from "./age";

const today = new Date("2026-12-21T09:00:00");

describe("birthMonthToAge", () => {
  it("cuenta años y meses", () => expect(birthMonthToAge("2024-10", today)).toEqual({ years: 2, months: 2 }));
  it("nunca negativa", () => expect(birthMonthToAge("2027-03", today)).toEqual({ years: 0, months: 0 }));
});

describe("formatAge", () => {
  it.each([
    [{ years: 0, months: 0 }, "Menos de 1 mes"],
    [{ years: 0, months: 1 }, "1 mes"],
    [{ years: 0, months: 8 }, "8 meses"],
    [{ years: 1, months: 0 }, "1 año"],
    [{ years: 2, months: 3 }, "2 años y 3 meses"],
  ])("%j", (age, text) => expect(formatAge(age)).toBe(text));
});
