import Cookies from 'js-cookie';

import type { CartId } from '../types';

const CART_ID_COOKIE = 'cart_id';

// В cookie с чужих вёрдампов попадают literal-строки 'null' и 'undefined'
// (инцидент #17). Проверку не упрощать: trim и toLowerCase нужны,
// встречается и 'NULL' с пробелами.
export const isValidCartId = (value: unknown): value is CartId => {
  if (typeof value !== 'string') {
    return false;
  }

  const normalized = value.trim().toLowerCase();

  return !['', 'null', 'undefined'].includes(normalized);
};

export const getCartId = (): CartId => {
  const value = Cookies.get(CART_ID_COOKIE);

  return isValidCartId(value) ? value : '';
};

export const getCartIdFromUrl = (): CartId => {
  const id = new URLSearchParams(window.location.search).get('id');

  return id ?? '';
};

export const storeCartId = (id: CartId) => {
  Cookies.set(CART_ID_COOKIE, id, { expires: 30, path: '/' });
};
