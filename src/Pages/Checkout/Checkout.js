import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { formatPrice } from '../../CommonUtils/commanUnits';
import { clearCart } from '../Cart/CartSlice';
import './Checkout.css';

const Checkout = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.Cart.cart);
  const totalPrice = useSelector((state) => state.Cart.totalPrice);
  const userData = useSelector((state) => state.user.UserDetails);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const placeDemoOrder = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!userData?.id || !form.reportValidity() || cart.length === 0) {
      return;
    }

    const formData = new FormData(form);
    setOrderConfirmation({
      id: `FF-${Date.now().toString().slice(-8)}`,
      name: formData.get('name'),
      total: totalPrice
    });
    dispatch(clearCart());
  };

  if (!userData?.id) {
    return (
      <section className="container checkout-page py-5 text-center">
        <div className="checkout-confirmation mx-auto p-4 p-md-5">
          <h1 className="h2 mb-3">Sign in to continue</h1>
          <p className="text-secondary mb-4">
            Please log in to continue to checkout. You can return here after signing in.
          </p>
          <Link className="btn btn-primary" to="/login" state={{ from: '/checkout' }}>
            Log in to continue
          </Link>
        </div>
      </section>
    );
  }

  if (orderConfirmation) {
    return (
      <section className="container checkout-page py-5">
        <div className="checkout-confirmation text-center mx-auto p-4 p-md-5">
          <div className="checkout-success-icon" aria-hidden="true">✓</div>
          <h1 className="h2 mb-3">Order confirmed!</h1>
          <p className="text-secondary">
            Thanks for shopping with FreshFinds, {orderConfirmation.name}. This is a demo order;
            no payment was processed.
          </p>
          <p className="mb-1">Order reference</p>
          <p className="fw-bold fs-5">{orderConfirmation.id}</p>
          <p className="mb-4">Order total: <strong>{formatPrice(orderConfirmation.total)}</strong></p>
          <Link className="btn btn-primary" to="/">Continue shopping</Link>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="container checkout-page py-5 text-center">
        <h1 className="h2 mb-3">Your cart is empty</h1>
        <p className="text-secondary mb-4">Add an item to your cart before checking out.</p>
        <Link className="btn btn-primary" to="/">Browse products</Link>
      </section>
    );
  }

  return (
    <section className="container checkout-page py-5">
      <div className="mb-4">
        <h1 className="h2 fw-bold">Checkout</h1>
        <p className="text-secondary mb-0">Enter delivery details to place your demo order.</p>
      </div>

      <div className="row g-4 align-items-start">
        <div className="col-lg-7">
          <form onSubmit={placeDemoOrder} className="checkout-card">
            <h2 className="h5 fw-bold mb-3">Delivery details</h2>
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-name">Full name</label>
                <input className="form-control" id="checkout-name" name="name" autoComplete="name" required />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-email">Email address</label>
                <input className="form-control" id="checkout-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-address">Street address</label>
                <input className="form-control" id="checkout-address" name="address" autoComplete="street-address" required />
              </div>
              <div className="col-md-7">
                <label className="form-label" htmlFor="checkout-city">City</label>
                <input className="form-control" id="checkout-city" name="city" autoComplete="address-level2" required />
              </div>
              <div className="col-md-5">
                <label className="form-label" htmlFor="checkout-postal">Postal code</label>
                <input className="form-control" id="checkout-postal" name="postalCode" autoComplete="postal-code" required />
              </div>
            </div>

            <div className="checkout-payment-notice mt-4">
              <h2 className="h5 fw-bold">Payment</h2>
              <p className="mb-0">
                Demo checkout only. No payment will be collected and no card details are needed.
              </p>
            </div>

            <button className="btn btn-primary btn-lg w-100 mt-4" type="submit">
              Place demo order · {formatPrice(totalPrice)}
            </button>
          </form>
        </div>

        <div className="col-lg-5">
          <aside className="checkout-card" aria-label="Order summary">
            <h2 className="h5 fw-bold mb-3">Order summary</h2>
            <div className="checkout-items">
              {cart.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <img src={item.thumbnail} alt="" />
                  <div className="flex-grow-1">
                    <p className="fw-semibold mb-1">{item.title}</p>
                    <p className="text-secondary small mb-0">Quantity: {item.quantity}</p>
                  </div>
                  <strong>{formatPrice(Math.floor(item.price - (item.price * item.discountPercentage / 100)) * item.quantity)}</strong>
                </div>
              ))}
            </div>
            <div className="checkout-total">
              <span>Total</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>
            <Link className="checkout-back-link" to="/cart">Return to cart</Link>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
