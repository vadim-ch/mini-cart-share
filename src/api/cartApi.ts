import type { Cart, CartId, CartItem } from '../types';

const API_BASE = '/api/v1';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Бэк иногда отвечает 200 с телом { error } (инцидент #42).
// Поэтому проверяем тело даже при ok — не убирать.
const unwrap = async <T>(response: Response): Promise<T> => {
  const data = await response.json();

  if (!response.ok || data?.error) {
    throw new ApiError(response.status, data?.error ?? 'Не удалось получить данные');
  }

  return data as T;
};

export const fetchCart = async (cartId: CartId): Promise<Cart> => {
  const response = await fetch(`${API_BASE}/cart/${cartId}`);

  return unwrap<Cart>(response);
};

export const addToCart = async (cartId: CartId, item: CartItem): Promise<Cart> => {
  const response = await fetch(`${API_BASE}/cart/${cartId}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });

  return unwrap<Cart>(response);
};
