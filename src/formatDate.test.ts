import { describe, it, expect } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("formats a date as YYYY-MM-DD", () => {
    expect(formatDate(new Date(Date.UTC(2026, 10, 27)))).toBe("2026-11-27");
  });

  it("pads single-digit months and days with a leading zero", () => {
    expect(formatDate(new Date(Date.UTC(2026, 0, 5)))).toBe("2026-01-05");
  });

  it("uses the UTC date, not the local date, near midnight", () => {
    expect(formatDate(new Date("2026-03-01T23:30:00Z"))).toBe("2026-03-01");
  });

  it("pads years with fewer than four digits", () => {
    const early = new Date(0);
    early.setUTCFullYear(7, 0, 1);
    expect(formatDate(early)).toBe("0007-01-01");
  });

  it("throws a RangeError for an invalid date", () => {
    expect(() => formatDate(new Date("not a date"))).toThrow(RangeError);
  });
});
