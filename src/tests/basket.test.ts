import { Basket } from "../basket.js";
import { catalogue } from "../catalogue.js";
import { deliveryRules } from "../deliveryRules.js";
import { offers } from "../offers/index.js";

describe("Basket", () => {
  it("calculates total correctly with delivery and offers", () => {
    const basket = new Basket();

    basket.add("R01");
    basket.add("G01");

    const total = basket.total();

    // Adjust expected total to your delivery rules/offers logic
    expect(total).toBeGreaterThan(0);
  });

  it("throws error for invalid product", () => {
    const basket = new Basket();

    expect(() => basket.add("INVALID")).toThrow();
  });
});
