import { restoreSharedCart } from '../cartSlice';

import * as cartApi from '../../api/cartApi';

import { getCartIdFromUrl } from '../../utils/cartId';

jest.mock('../../utils/cartId', () => ({
  ...jest.requireActual('../../utils/cartId'),
  getCartIdFromUrl: jest.fn(() => 'b-from-link'),
}));

describe('restoreSharedCart', () => {
  it('восстанавливает корзину по id из ссылки', async () => {
    const spy = jest.spyOn(cartApi, 'fetchCart').mockResolvedValue({
      id: 'b-from-link',
      items: [],
      total: 0,
    });

    const dispatch = jest.fn();

    await restoreSharedCart()(dispatch, (() => ({})) as any, undefined);

    expect(dispatch).toHaveBeenCalledTimes(2);
    expect(spy).toHaveBeenCalledWith('b-from-link');
  });
});
