import { test, describe, expect } from "@jest/globals";
import { formatPhoneNumber, isValidPhone } from "../../lib/utils";

describe("isValidPhone", () => {
  test("accepts valid phone numbers starting with a country code", () => {
    expect(isValidPhone("+254712345678")).toBe(true);
  });

  test("rejects a phone number that does not start with the + sign", () => {
    expect(isValidPhone("254712345678")).toBe(false);
  });

  test("rejects empty or short phone numbers", () => {
    expect(isValidPhone("")).toBe(false);
    expect(isValidPhone("+25412")).toBe(false);
  });
});

describe("formatPhoneNumber", () => {
  test("strips extensions and leading country code 1", () => {
    expect(formatPhoneNumber("1-770-736-8031 x56442")).toBe("(770) 736-8031");
  });

  test("formats dot-separated 10-digit numbers consistently", () => {
    expect(formatPhoneNumber("210.067.6132")).toBe("(210) 067-6132");
  });

  test("returns fallback when phone is missing", () => {
    expect(formatPhoneNumber(undefined)).toBe("000-954-869");
  });
});
