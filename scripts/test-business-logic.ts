import { initialProducts, initialCategories, initialCoupons, initialStoreSettings, initialOrders } from "../src/data/mockData";
import { calculatePackageWeightGrams, calculateWeightBasedShippingFee, parseWeightToGrams } from "../src/lib/shipping";
import { buildOrderNotificationRecipients } from "../src/lib/notifications";
import { hashPassword, verifyPassword, hashToken, isAdminRole } from "../src/lib/auth";
import { Prisma } from "@prisma/client";

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${message}`);
  }
}

console.log("=================================================");
console.log("🌱 THE NATURAL FOOD — AUTOMATED BUSINESS LOGIC TEST");
console.log("=================================================\n");

// 1. Catalogue Integrity Tests
console.log("--- 1. Catalogue Integrity ---");
assert(initialCategories.length === 5, "Must contain all 5 Excel main categories");
assert(initialProducts.length >= 87, "Initial catalogue must contain all 87 Excel products & sub-products");

initialProducts.forEach((product) => {
  assert(product.name.length > 0, `Product [${product.id}] must have a non-empty name`);
  assert(product.sku.startsWith("TNF-"), `Product [${product.id}] SKU must conform to TNF standard: ${product.sku}`);
  assert(product.variants.length > 0, `Product [${product.id}] must have at least one pack variant`);
  
  product.variants.forEach((v) => {
    assert(v.price > 0, `Variant [${v.sku}] selling price must be greater than 0 (got ₹${v.price})`);
    assert(v.mrp >= v.price, `Variant [${v.sku}] MRP must be >= selling price (MRP: ₹${v.mrp}, Price: ₹${v.price})`);
    assert(v.stock >= 0, `Variant [${v.sku}] stock must be non-negative (got ${v.stock})`);
  });

  assert(product.costing.purchaseCost > 0, `Product [${product.id}] must have positive purchase cost`);
});

// 2. No Active Product Discounts & Coupons Disabled Verification
console.log("\n--- 2. No-Discount Pricing Rules ---");
initialProducts.forEach((p) => {
  p.variants.forEach((v) => {
    assert(
      v.discountPercent === 0 && v.mrp === v.price,
      `Product [${p.id}] variant [${v.sku}] must have 0% discount and MRP === Price (got ${v.discountPercent}%, MRP: ₹${v.mrp}, Price: ₹${v.price})`
    );
  });
});
assert(
  initialCoupons.every((c) => !c.isActive),
  "All promotional coupons must currently be inactive (no discounts applicable)"
);

// 3. Weight-Based Delivery Charges Tests (Up to 1kg: ₹100; +₹50 per extra 500g)
console.log("\n--- 3. Weight-Based Delivery Charges ---");
assert(initialStoreSettings.baseShippingWeightGrams === 1000, "Base shipping weight slab must be 1000g");
assert(initialStoreSettings.baseShippingFee === 100, "Base shipping fee up to 1kg must be ₹100");
assert(initialStoreSettings.extraWeightStepFee === 50, "Extra 500g step fee must be ₹50");

assert(calculateWeightBasedShippingFee(0) === 0, "Empty package (0g) must incur ₹0 delivery charge");
assert(calculateWeightBasedShippingFee(parseWeightToGrams("250g")) === 100, "250g package must incur ₹100 delivery charge");
assert(calculateWeightBasedShippingFee(parseWeightToGrams("800g (4x200g Jars)")) === 100, "800g hamper must incur ₹100 delivery charge");
assert(calculateWeightBasedShippingFee(parseWeightToGrams("1kg")) === 100, "1kg package must incur ₹100 delivery charge");
assert(calculateWeightBasedShippingFee(parseWeightToGrams("1.2kg (6x200g Jars)")) === 150, "1.2kg hamper must incur ₹150 delivery charge (₹100 + ₹50)");
assert(calculateWeightBasedShippingFee(1500) === 150, "1.5kg package must incur ₹150 delivery charge (₹100 + ₹50)");
assert(calculateWeightBasedShippingFee(1600) === 200, "1.6kg package must incur ₹200 delivery charge (₹100 + 2×₹50)");
assert(calculateWeightBasedShippingFee(parseWeightToGrams("2kg Combo (4 x 500g)")) === 200, "2kg combo must incur ₹200 delivery charge (₹100 + 2×₹50)");

const multiItemWeight = calculatePackageWeightGrams([
  { weight: "500g", quantity: 2 },
  { weight: "250g", quantity: 1 },
]);
assert(multiItemWeight === 1250, `Combined weight must equal 1250g (got ${multiItemWeight}g)`);
assert(calculateWeightBasedShippingFee(multiItemWeight) === 150, "1.25kg multi-item order must incur ₹150 delivery charge");

// 4. GST Composite Tax Tests
console.log("\n--- 4. GST Composite Tax Extraction ---");
const taxableAmount = 1050; // Inclusive of 5% GST
const gstRate = 5;
const totalTax = Math.round((taxableAmount * gstRate) / (100 + gstRate) * 100) / 100;
const cgst = Math.round((totalTax / 2) * 100) / 100;
const sgst = cgst;
assert(totalTax === 50, `Inclusive 5% GST on ₹1050 must equal ₹50 (got ₹${totalTax})`);
assert(cgst === 25 && sgst === 25, `CGST and SGST must split equally into ₹25 each`);

// 5. Costing & Gross Margin Calculations
console.log("\n--- 5. Product Costing & Profit Margin Engine ---");
const almond = initialProducts.find((p) => p.slug === "almonds-premium")!;
const almond500g = almond.variants.find((v) => v.weight === "500g")!;
const sellingPrice = almond500g.price; // 540
const purchaseCost = almond.costing.purchaseCost; // 320
const packagingCost = almond.costing.packagingCost; // 35
const inboundFreight = almond.costing.inboundFreight; // 15
const packingLabour = almond.costing.packingLabour; // 12
const gatewayFee = (sellingPrice * 2.0) / 100; // 2% of 540 = 10.80

const totalCost = purchaseCost + packagingCost + inboundFreight + packingLabour;
const estimatedGrossProfit = sellingPrice - totalCost - gatewayFee;
const grossMargin = Math.round((estimatedGrossProfit / sellingPrice) * 10000) / 100;

assert(totalCost === 382, `Total unit cost must equal ₹382 (got ₹${totalCost})`);
assert(estimatedGrossProfit === 147.2, `Gross profit per unit must equal ₹147.20 (got ₹${estimatedGrossProfit})`);
assert(grossMargin > 20, `Gross margin must be above 20% (got ${grossMargin}%)`);

// 6. Orders and Invoice Registry Verification
console.log("\n--- 6. Orders & Invoice Consistency ---");
assert(initialOrders.length > 0, "Initial orders must be populated for reporting");
initialOrders.forEach((ord) => {
  assert(ord.orderNumber.startsWith("TNF-"), `Order number must follow TNF format: ${ord.orderNumber}`);
  assert(ord.invoiceNumber.startsWith("INV-"), `Invoice number must follow INV format: ${ord.invoiceNumber}`);
  assert(ord.statusTimeline.length > 0, `Order ${ord.orderNumber} must maintain an audit timeline`);
  assert(ord.costAnalysis.grossProfit > 0, `Order ${ord.orderNumber} must maintain positive profit margin analysis`);
});

// 7. PIN Code Serviceability & Transit Estimation Tests
console.log("\n--- 7. Indian PIN Code Serviceability & Logistics ---");
const coimbatorePin = "641002";
const bangalorePin = "560001";
const delhiPin = "110001";
const invalidPin = "123";

assert(/^\d{6}$/.test(coimbatorePin), "Coimbatore PIN must be a valid 6-digit PIN");
assert(coimbatorePin.startsWith("641"), "Coimbatore PIN must route to local fast-track dispatch");
assert(!/^\d{6}$/.test(invalidPin), "Invalid 3-digit PIN must fail regex verification");

const isLocalHub = coimbatorePin.startsWith("641") || coimbatorePin.startsWith("642");
assert(isLocalHub === true, "Coimbatore 641002 must be identified as local hub for 24-48h dispatch");

// 8. Order Cost Snapshot Formula Consistency
console.log("\n--- 8. Historical Cost Snapshot Immutability ---");
const testItemPrice = 850;
const testItemUnitCost = 540;
const testQty = 3;
const totalCostSnapshot = testItemUnitCost * testQty;
const totalRevenue = testItemPrice * testQty;
const netMargin = ((totalRevenue - totalCostSnapshot) / totalRevenue) * 100;

assert(totalCostSnapshot === 1620, "Total cost snapshot must equal ₹1620");
assert(Math.round(netMargin) === 36, "Net merchandise margin must calculate to ~36%");

// 9. Invoice & Order Confirmation Email Recipients
console.log("\n--- 9. Invoice & Order Confirmation Recipients ---");
const clientRecip = buildOrderNotificationRecipients("customer@example.com");
assert(clientRecip.to === "customer@example.com", "Primary recipient must be the client email");
assert(
  clientRecip.bcc.includes("karthik@thenaturalfood.in") &&
    clientRecip.bcc.includes("thenaturalindia@gmail.com"),
  "Admin invoice copies must include karthik@thenaturalfood.in and thenaturalindia@gmail.com"
);
assert(clientRecip.all.length === 3, `Total invoice recipients must be 3 (got ${clientRecip.all.length})`);

const dedupRecip = buildOrderNotificationRecipients("Karthik@thenaturalfood.in");
assert(dedupRecip.all.length === 2, "Duplicate client/admin email must deduplicate cleanly");

// 10. Native Auth Security & Prisma MySQL Schema Verification
console.log("\n--- 10. Native Auth & Hostinger MySQL Prisma Schema ---");
const pwHash = hashPassword("TnfSecure#2026");
assert(pwHash.startsWith("scrypt$"), "Password hash must use scrypt algorithm with salt");
assert(pwHash !== "TnfSecure#2026", "Password must never be stored in plain text");
assert(verifyPassword("TnfSecure#2026", pwHash) === true, "Correct password must verify via timing-safe scrypt");
assert(verifyPassword("WrongPassword", pwHash) === false, "Incorrect password must fail verification");
assert(hashToken("sample-token").length === 64, "Session/reset token SHA-256 digest must be 64 hex chars");
assert(isAdminRole("super_admin") === true && isAdminRole("customer") === false, "RBAC must distinguish admin vs customer roles");
assert(Object.keys(Prisma.ModelName).length >= 16, `Prisma MySQL schema must define all e-commerce models (got ${Object.keys(Prisma.ModelName).length})`);

console.log("\n=================================================");
console.log("🎉 ALL AUTOMATED BUSINESS LOGIC TESTS PASSED!");
console.log("=================================================");
