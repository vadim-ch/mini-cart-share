import { useSelector } from 'react-redux';

import { CartItemRow } from './CartItemRow';

import { selectCartItems, selectRestoredFromShare } from '../store/cartSlice';

export const CartList = () => {
  const items = useSelector(selectCartItems);
  const restoredFromShare = useSelector(selectRestoredFromShare);

  if (items.length === 0) {
    return <p className="cart-empty">Корзина пуста</p>;
  }

  return (
    <div className="cart-content">
      {restoredFromShare && <div className="cart-banner">Корзина восстановлена по ссылке</div>}
      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id}>
            <CartItemRow item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
};
