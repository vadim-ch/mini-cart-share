export type CartId = string;

export type CartItemId = string;

export interface CartItemDetails {
  brandName?: string;
  productUrl?: string;
}

export interface CartItem {
  id: CartItemId;
  title: string;
  price: number;
  quantity: number;
  isPreorder?: boolean;
  details?: CartItemDetails;
}

export interface Cart {
  id: CartId;
  items: CartItem[];
  total: number;
}
