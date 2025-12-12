/**
 * Ticket Requirements (KT-1):
 * 1. Check discount percentage on creation.
 * 2. If discount >= 20%, append "HOT DEAL" badge (updated from comment).
 * 3. Store calculated price.
 */

interface Badge {
  label: string;
  color: string;
}

interface Product {
  id: number;
  name: string;
  originalPrice: number;
  discountPercent: number;
  finalPrice: number;
  badge?: Badge;
}

function createProduct(
  name: string, 
  price: number, 
  discount: number
): Product {
  const product: Product = {
    id: Math.floor(Math.random() * 1000),
    name,
    originalPrice: price,
    discountPercent: discount,
    finalPrice: price - (price * (discount / 100)),
  };

  // Apply "HOT DEAL" badge if discount >= 20%
  if (discount >= 20) {
    product.badge = {
      label: "HOT DEAL",
      color: "#FF0000"
    };
  }

  return product;
}
  
  // --- Test Cases ---
  
  // Case A: Low discount (Should have NO badge)
  const standardItem = createProduct("Generic T-Shirt", 25.00, 10);
  console.log("--- Standard Item ---");
  console.log(standardItem);
  
  // Case B: High discount (Should have "Sale" badge)
  const dealItem = createProduct("Noise Cancelling Headphones", 300.00, 25);
  console.log("\n--- Deal Item ---");
  console.log(dealItem);
  
  // Case C: Edge case exactly 20% (Should have "Sale" badge)
  const edgeItem = createProduct("Winter Jacket", 100.00, 20);
  console.log("\n--- Edge Case Item (20%) ---");
  console.log(edgeItem);