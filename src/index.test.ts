import { describe, it, expect, vi, afterEach } from 'vitest'
import { fetchApi } from './index'
import { z } from 'zod'
import axios from 'axios';

describe("Basic Math", () => {
  it("should add two numbers correctly", () => {
    const result = 2 + 2;
    expect(result).toBe(4);
  });
});

describe("fetchApi Tests", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should return success true when API data is valid", async () => {
    // 1. We tell Vitest: "Hey, replace axios.get with a fake function"
    // and make it instantly return the fake data we want.
    vi.spyOn(axios, "get").mockResolvedValue({
      data: { id: 1, name: "Godwin" }
    });

    // 2. Create a Zod schema for the fake data
    const schema = z.object({ id: z.number(), name: z.string() });

    // 3. Call your actual function
    const result = await fetchApi("https://fakeurl.com", schema);

    // 4. Check the results
    expect(result.success).toBe(true);
    expect(result.data?.name).toBe("Godwin");
  });

  it("should return success false when API data is invalid", async () => {
    vi.spyOn(axios, "get").mockResolvedValue({
      data: { id: "one", name: 123 }
    });

    const schema = z.object({ id: z.number(), name: z.string() });
    const result = await fetchApi("https://fakeurl.com", schema);

    expect(result.success).toBe(false);
    expect(result.error).toBe("Data validation failed");
  });

  it("should return success false when network fails", async () => {
    vi.spyOn(axios, "get").mockRejectedValue(new Error("Network Error"));

    const schema = z.object({ id: z.number(), name: z.string() });
    const result = await fetchApi("https://fakeurl.com", schema);

    expect(result.success).toBe(false);
    expect(result.error).toBe("Network Error");
  });
});