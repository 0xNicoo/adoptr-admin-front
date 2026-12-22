import { describe, expect, it } from "vitest";
import { formatDate, formatDateTime } from "./format";

const now = new Date("2026-12-21T09:00:00");

describe("formatDateTime", () => {
  it("hoy", () => expect(formatDateTime("2026-12-21T06:40:00", now)).toBe("Hoy · 06:40"));
  it("ayer", () => expect(formatDateTime("2026-12-20T22:15:00", now)).toBe("Ayer · 22:15"));
  it("este año", () => expect(formatDateTime("2026-12-19T11:30:00", now)).toBe("19/12 · 11:30"));
  it("otro año", () => expect(formatDateTime("2025-12-19T11:30:00", now)).toBe("19/12/2025 · 11:30"));
  it("ayer cruzando el año", () =>
    expect(formatDateTime("2025-12-31T23:05:00", new Date("2026-01-01T08:00:00"))).toBe("Ayer · 23:05"));
});

describe("formatDate", () => {
  it("día, mes y año", () => expect(formatDate("2026-12-02T10:00:00")).toBe("02/12/2026"));
});
