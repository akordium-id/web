import { describe, it, expect } from "vitest";
import { products } from "./pricing";

describe("Catalog Framing Polish", () => {
  it("provides roiNote for system products (inventory-starter & business-system-base)", () => {
    const inventory = products.find((p) => p.slug === "inventory-starter");
    const modular = products.find((p) => p.slug === "business-system-base");

    expect(inventory?.roiNote?.title).toBeTruthy();
    expect(inventory?.roiNote?.description).toBeTruthy();
    expect(modular?.roiNote?.title).toBeTruthy();
    expect(modular?.roiNote?.description).toBeTruthy();
  });

  it("keeps roiNote optional and preserves Company Profile pricing/duration with differentiation FAQ", () => {
    const companyProfile = products.find((p) => p.slug === "company-profile");
    expect(companyProfile?.roiNote).toBeUndefined();
    expect(companyProfile?.startingPrice).toBe(3_000_000);
    expect(companyProfile?.estimatedDuration).toBe("4-5 hari kerja");
    expect(companyProfile?.faq?.length).toBeGreaterThanOrEqual(3);
  });
});
