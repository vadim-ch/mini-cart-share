import { isValidCartId } from '../cartId';

describe('isValidCartId', () => {
  it.each(['', 'null', 'undefined', '  NULL  '])('отвергает мусорное значение %j', (value) => {
    expect(isValidCartId(value)).toBe(false);
  });

  it('принимает обычный id', () => {
    expect(isValidCartId('b-42f9e1')).toBe(true);
  });

  it('отвергает не-строку', () => {
    expect(isValidCartId(undefined)).toBe(false);
  });
});
