import { describe, expect, it } from "vitest";
import { money, whatsappUrl } from "./utils";
describe("presentation helpers", () => {
  it("keeps unknown prices explicit", () => expect(money(null)).toBe("Tarif akan dikonfirmasi"));
  it("encodes WhatsApp message", () =>
    expect(whatsappUrl("+62812", "Keluhan tidak disertakan")).toContain(
      "Keluhan%20tidak%20disertakan",
    ));
});
