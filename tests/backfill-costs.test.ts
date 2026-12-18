import { describe, expect, it } from "bun:test";
import { ratesFor } from "../scripts/backfill-costs.ts";

describe("ratesFor", () => {
	it("prices gemini-helium and effort-qualified variants", () => {
		const expected = { input: 1.5, output: 7.5, cacheRead: 0.075, cacheWrite: 0 };
		expect(ratesFor("gemini-helium")).toEqual(expected);
		expect(ratesFor("gemini-helium-low")).toEqual(expected);
		expect(ratesFor("gemini-helium-medium")).toEqual(expected);
		expect(ratesFor("gemini-helium-high")).toEqual(expected);
		expect(ratesFor("gemini-helium-xhigh")).toEqual(expected);
	});

	it("preserves existing model rates", () => {
		expect(ratesFor("gemini-4-hydrogen")).toEqual({ input: 1.5, output: 7.5, cacheRead: 0.075, cacheWrite: 0 });
		expect(ratesFor("gemini-4-neon")).toEqual({ input: 3, output: 15, cacheRead: 0.15, cacheWrite: 0 });
		expect(ratesFor("gemini-4-carbon")).toEqual({ input: 2, output: 10, cacheRead: 0.1, cacheWrite: 0 });
		expect(ratesFor("gemini-4-argon")).toEqual({ input: 2, output: 10, cacheRead: 0.1, cacheWrite: 0 });
		expect(ratesFor("gemini-3.8-flash")).toEqual({ input: 0.75, output: 3.75, cacheRead: 0.075, cacheWrite: 0 });
		expect(ratesFor("gemini-3.1-pro")).toEqual({
			input: 2,
			output: 12,
			cacheRead: 0.2,
			cacheWrite: 0,
			tiers: [{ input: 4, output: 18, cacheRead: 0.4, cacheWrite: 0, inputTokensAbove: 200_000 }],
		});
	});

	it("returns undefined for unknown models", () => {
		expect(ratesFor("unknown-model")).toBeUndefined();
		expect(ratesFor("")).toBeUndefined();
	});
});
