export const ORDER_KEY = "solenne-preview-order";

export type PreviewOrder = {
  id: string;
  placedAt: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    pincode: string;
    notes: string;
  };
  items: {
    slug: string;
    name: string;
    qty: number;
    price: number;
    size: string;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
};
