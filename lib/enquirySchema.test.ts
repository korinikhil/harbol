import { describe, expect, it } from "vitest";
import { enquiry } from "./content";
import {
  listStartMonths,
  validateEnquiry,
  type EnquiryField,
  type EnquiryValues,
} from "./enquirySchema";

const { messages } = enquiry;
const months = ["2027-01", "2027-02"];
const validValues: EnquiryValues = {
  name: "Dana Reyes",
  email: "dana@example.com",
  boatLength: "42",
  startMonth: "2027-02",
};

function errorFor(field: EnquiryField, value: string) {
  const validation = validateEnquiry({ ...validValues, [field]: value }, months);
  return validation.ok ? undefined : validation.fieldErrors[field];
}

describe("validateEnquiry", () => {
  it("accepts a complete enquiry and returns the length as a number", () => {
    expect(validateEnquiry(validValues, months)).toEqual({
      ok: true,
      enquiry: { ...validValues, boatLength: 42 },
    });
  });

  it("trims spaces around the name and email", () => {
    const validation = validateEnquiry(
      { ...validValues, name: "  Dana Reyes ", email: " dana@example.com " },
      months,
    );
    expect(validation).toMatchObject({
      ok: true,
      enquiry: { name: "Dana Reyes", email: "dana@example.com" },
    });
  });

  it.each<[EnquiryField, string, string]>([
    ["name", "", messages.nameMissing],
    ["name", "   ", messages.nameMissing],
    ["name", "D", messages.nameLength],
    ["name", "D".repeat(81), messages.nameLength],
    ["email", "", messages.emailMissing],
    ["email", "dana.example.com", messages.emailInvalid],
    ["email", `${"d".repeat(250)}@example.com`, messages.emailInvalid],
    ["boatLength", "", messages.boatLengthMissing],
    ["boatLength", "abc", messages.boatLengthInvalid],
    ["boatLength", "42.5", messages.boatLengthInvalid],
    ["boatLength", "5", messages.boatLengthInvalid],
    ["boatLength", "500", messages.boatLengthInvalid],
    ["startMonth", "", messages.startMonthMissing],
    ["startMonth", "2031-06", messages.startMonthInvalid],
  ])("rejects %s %j with its own message", (field, value, message) => {
    expect(errorFor(field, value)).toBe(message);
  });

  it("accepts the shortest and longest boats", () => {
    expect(errorFor("boatLength", "15")).toBeUndefined();
    expect(errorFor("boatLength", "200")).toBeUndefined();
  });

  it("reports every empty field at once", () => {
    const validation = validateEnquiry(
      { name: "", email: "", boatLength: "", startMonth: "" },
      months,
    );
    expect(validation).toEqual({
      ok: false,
      fieldErrors: {
        name: messages.nameMissing,
        email: messages.emailMissing,
        boatLength: messages.boatLengthMissing,
        startMonth: messages.startMonthMissing,
      },
    });
  });
});

describe("listStartMonths", () => {
  it("lists the twelve months after the current one", () => {
    const listed = listStartMonths(new Date("2026-12-25T15:00:00Z"));
    expect(listed).toHaveLength(12);
    expect(listed[0]).toEqual({ value: "2027-01", label: "January 2027" });
    expect(listed[11]).toEqual({ value: "2027-12", label: "December 2027" });
  });
});
