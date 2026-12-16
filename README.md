# mini-cart

Песочница cart-домена вымышленного интернет-магазина: список товаров корзины,
загрузка по id из cookie, восстановление корзины по ссылке.

Код вырезан из демо-проекта с минимальными правками: точка входа и стили опущены,
чтобы не мешать чтению. Это фрагмент для ревью — запускать проект не требуется,
всё, что нужно для понимания, лежит в `src/`.

## Стек

React 19, TypeScript (strict), Redux Toolkit, js-cookie, Jest + ts-jest.

## Структура

```
src/
├── api/cartApi.ts        # HTTP-слой корзины
├── components/           # CartList, CartItemRow
├── store/                # слайс корзины и корневой стор
├── types.ts              # доменные типы
└── utils/cartId.ts       # работа с cookie cart_id
```

## Скрипты

- `yarn test` — Jest
- `yarn typecheck` — `tsc --noEmit`
