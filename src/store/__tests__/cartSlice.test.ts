import reducer, { cartActions, loadCart } from '../cartSlice';

import type { CartState } from '../cartSlice';

const initialState: CartState = {
  id: '',
  items: [],
  total: 0,
  isFetching: false,
  error: null,
};

const item = { id: 'i-1', title: 'Смартфон', price: 19990, quantity: 1 };

describe('cartSlice', () => {
  it('itemRemoved убирает товар из списка', () => {
    const state: CartState = { ...initialState, items: [item] };

    const next = reducer(state, cartActions.itemRemoved('i-1'));

    expect(next.items).toHaveLength(0);
  });

  it('loadCart.fulfilled заполняет корзину', () => {
    const cart = { id: 'b-1', items: [item], total: 19990 };

    const next = reducer(initialState, loadCart.fulfilled(cart, '', undefined));

    expect(next.items).toEqual(cart.items);
    expect(next.total).toBe(19990);
    expect(next.isFetching).toBe(false);
  });

  it('loadCart.rejected сохраняет текст ошибки', () => {
    const next = reducer(initialState, loadCart.rejected(new Error('x'), '', undefined, 'Бэк недоступен'));

    expect(next.error).toBe('Бэк недоступен');
  });
});
