import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { fetchCart } from '../api/cartApi';
import type { Cart, CartId, CartItemId, CartItem } from '../types';
import { getCartId } from '../utils/cartId';

import type { RootState } from './index';

export interface CartState {
  id: CartId;
  items: CartItem[];
  total: number;
  isFetching: boolean;
  error: string | null;
}

const emptyCart: Cart = { id: '', items: [], total: 0 };

const initialState: CartState = {
  ...emptyCart,
  isFetching: false,
  error: null,
};

export const loadCart = createAsyncThunk<Cart, undefined, { rejectValue: string }>(
  'cart/load',
  async (_, { rejectWithValue }) => {
    try {
      const cartId = getCartId();

      // Пустой id — это пустая корзина, а не ошибка
      return cartId ? await fetchCart(cartId) : emptyCart;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Не удалось загрузить корзину',
      );
    }
  },
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    itemRemoved(state, action: PayloadAction<CartItemId>) {
      state.items = state.items.filter(({ id }) => id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCart.pending, (state) => {
        state.isFetching = true;
        state.error = null;
      })
      .addCase(loadCart.fulfilled, (state, action) => {
        state.id = action.payload.id;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.isFetching = false;
      })
      .addCase(loadCart.rejected, (state, action) => {
        state.error = action.payload ?? 'Не удалось загрузить корзину';
        state.isFetching = false;
      });
  },
});

export const cartActions = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartTotal = (state: RootState) => state.cart.total;
