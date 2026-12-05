import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import Checkout from './Checkout';
import cartReducer from '../Cart/CartSlice';

test('places a demo order and clears the cart without processing payment', () => {
  const store = configureStore({
    reducer: { Cart: cartReducer },
    preloadedState: {
      Cart: {
        cart: [{
          id: 1,
          title: 'Test product',
          thumbnail: '',
          price: 20,
          discountPercentage: 0,
          quantity: 1
        }],
        cartStatus: '',
        CartSuccessMsg: false,
        totalPrice: 20,
        totalQuantity: 1
      }
    }
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Checkout />
      </MemoryRouter>
    </Provider>
  );

  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Test Customer' } });
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'test@example.com' } });
  fireEvent.change(screen.getByLabelText('Street address'), { target: { value: '123 Main Street' } });
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Springfield' } });
  fireEvent.change(screen.getByLabelText('Postal code'), { target: { value: '12345' } });
  fireEvent.click(screen.getByRole('button', { name: /place demo order/i }));

  expect(screen.getByText('Order confirmed!')).toBeInTheDocument();
  expect(screen.getByText(/no payment was processed/i)).toBeInTheDocument();
  expect(store.getState().Cart.cart).toHaveLength(0);
  expect(store.getState().Cart.totalPrice).toBe(0);
});
