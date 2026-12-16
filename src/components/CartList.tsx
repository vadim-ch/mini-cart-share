import { useSelector } from 'react-redux';

import { CartItemRow } from './CartItemRow';

import { selectCartItems } from '../store/cartSlice';

export const CartList = () => {
  const items = useSelector(selectCartItems);

  if (items.length === 0) {
    return <p className="cart-empty">Корзина пуста</p>;
  }

  return (
    <ul className="cart-list">
      {items.map((item) => (
        <li key={item.id}>
          <CartItemRow item={item} />
        </li>
      ))}
    </ul>
  );
};
