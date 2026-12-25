import { describe, expect, it } from "vitest";

import { formatPeriod } from "@/data/format-period";

describe("formatPeriod", () => {
  it('muestra "2C 2026" como "2.º cuatrimestre 2026"', () => {
    expect(formatPeriod("2C 2026")).toBe("2.º cuatrimestre 2026");
  });

  it("muestra los rangos de meses con «a»", () => {
    expect(formatPeriod("04/2026 – 11/2026")).toBe("04/2026 a 11/2026");
  });
});
