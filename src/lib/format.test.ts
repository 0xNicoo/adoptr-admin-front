import { describe, expect, it } from "vitest";
import { formatDate, formatDateTime } from "./format";

const now = new Date("2026-12-21T12:00:00Z");

describe("formatDateTime", () => {
  it("hoy", () => expect(formatDateTime("2026-12-21T06:40:00", now)).toBe("Hoy · 06:40"));
  it("ayer", () => expect(formatDateTime("2026-12-20T22:15:00", now)).toBe("Ayer · 22:15"));
  it("este año", () => expect(formatDateTime("2026-12-19T11:30:00", now)).toBe("19/12 · 11:30"));
  it("otro año", () => expect(formatDateTime("2025-12-19T11:30:00", now)).toBe("19/12/2025 · 11:30"));
  it("ayer cruzando el año", () =>
    expect(formatDateTime("2025-12-31T23:05:00", new Date("2026-01-01T11:00:00Z"))).toBe("Ayer · 23:05"));
  it("hoy en Argentina aunque en UTC ya sea mañana", () =>
    expect(formatDateTime("2026-12-21T22:10:00", new Date("2026-12-22T01:30:00Z"))).toBe("Hoy · 22:10"));
});

describe("formatDate", () => {
  it("día, mes y año", () => expect(formatDate("2026-12-02T10:00:00")).toBe("02/12/2026"));
});
