// src/index.ts
import { Basket } from "./basket.js";

// Test case 1: B01, G01 - Expected: $37.85
console.log("=== Test Case 1: B01, G01 ===");
const basket1 = new Basket();
basket1.add("B01");
basket1.add("G01");
console.log("Expected: $37.85");
console.log("Actual:  $" + basket1.total());
console.log();

// Test case 2: R01, R01 - Expected: $54.37
console.log("=== Test Case 2: R01, R01 ===");
const basket2 = new Basket();
basket2.add("R01");
basket2.add("R01");
console.log("Expected: $54.37");
console.log("Actual:  $" + basket2.total());
console.log();

// Test case 3: R01, G01 - Expected: $60.85
console.log("=== Test Case 3: R01, G01 ===");
const basket3 = new Basket();
basket3.add("R01");
basket3.add("G01");
console.log("Expected: $60.85");
console.log("Actual:  $" + basket3.total());
console.log();

// Test case 4: B01, B01, R01, R01, R01 - Expected: $98.27
console.log("=== Test Case 4: B01, B01, R01, R01, R01 ===");
const basket4 = new Basket();
basket4.add("B01");
basket4.add("B01");
basket4.add("R01");
basket4.add("R01");
basket4.add("R01");
console.log("Expected: $98.27");
console.log("Actual:  $" + basket4.total());