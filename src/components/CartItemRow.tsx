import type { CartItem } from '../types';

export const CartItemRow = ({ item }: { item: CartItem }) => (
  <div className="cart-item">
    <span className="cart-item__title">{item.title}</span>
    <span className="cart-item__price">{item.price * item.quantity} ₽</span>
  </div>
);
