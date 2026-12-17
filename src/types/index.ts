export type Stock = "In Stock" | "Out of Stock" | "Preorder" | "Restocking";
export type Product = {
  id: number; slug: string; name: string; description: string; department: "Furniture" | "Electronics";
  category: string; brand: string; price: number; compareAt?: number; image: string; images?: string[];
  stock: Stock; quantity: number; specs: Record<string, string>; warranty: string; delivery: string;
  featured?: boolean; isNew?: boolean;
};
export type CartLine = { product: Product; quantity: number };
export type Order = { reference: string; email: string; customer: string; phone: string; lines: CartLine[]; subtotal: number; shipping: number; total: number; state: string; lga: string; address: string; method: string; status: string; createdAt: string };

