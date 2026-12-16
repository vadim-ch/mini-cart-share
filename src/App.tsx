import { useEffect } from 'react';
import { Provider } from 'react-redux';

import { CartList } from './components/CartList';

import { store } from './store';
import { loadCart } from './store/cartSlice';

export const App = () => {
  useEffect(() => {
    void store.dispatch(loadCart());
  }, []);

  return (
    <Provider store={store}>
      <main className="cart-page">
        <h1>Корзина</h1>
        <CartList />
      </main>
    </Provider>
  );
};
