import { describe, expect, it } from "vitest";
import { parseReportsQuery, reportsHref, toReportsApiParams } from "./reports-query";

describe("parseReportsQuery", () => {
  it("por defecto", () => expect(parseReportsQuery({})).toEqual({ filter: "PENDING", page: 1 }));
  it("eliminadas en la página 3", () =>
    expect(parseReportsQuery({ filter: "removed", page: "3" })).toEqual({ filter: "REMOVED", page: 3 }));
  it("valores inválidos", () =>
    expect(parseReportsQuery({ filter: "foo", page: "-2" })).toEqual({ filter: "PENDING", page: 1 }));
  it("página no numérica", () => expect(parseReportsQuery({ page: "abc" }).page).toBe(1));
  it("página que no entra en un int del back", () => expect(parseReportsQuery({ page: "99999999999" }).page).toBe(1));
  it("página con decimales", () => expect(parseReportsQuery({ page: "2.5" }).page).toBe(1));
  it("parámetros repetidos toma el primero", () =>
    expect(parseReportsQuery({ filter: ["removed", "pending"], page: ["2", "9"] })).toEqual({ filter: "REMOVED", page: 2 }));
});

describe("toReportsApiParams", () => {
  it("página desde 0", () =>
    expect(toReportsApiParams({ filter: "REMOVED", page: 2 })).toBe("filter=REMOVED&page=1&pageSize=20"));
  it("con otro tamaño", () =>
    expect(toReportsApiParams({ filter: "PENDING", page: 1 }, 1)).toBe("filter=PENDING&page=0&pageSize=1"));
});

describe("reportsHref", () => {
  it("pendientes en la primera página", () => expect(reportsHref({ filter: "PENDING", page: 1 })).toBe("/reports"));
  it("eliminadas en la página 2", () =>
    expect(reportsHref({ filter: "REMOVED", page: 2 })).toBe("/reports?filter=removed&page=2"));
  it("pendientes en la página 3", () => expect(reportsHref({ filter: "PENDING", page: 3 })).toBe("/reports?page=3"));
});
