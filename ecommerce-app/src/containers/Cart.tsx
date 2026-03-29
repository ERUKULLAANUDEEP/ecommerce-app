import React from 'react';
import { useStore } from '../store/useStore';
import { CartItemComponent } from '../components/CartItemComponent';
import styles from './Cart.module.css';

export const Cart: React.FC = () => {
  const { cart, navigate } = useStore();

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping in screenshot
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <button className={styles.continueBtn} onClick={() => navigate('home')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.items}>
        {cart.map(item => (
          <CartItemComponent key={item.id} item={item} />
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className={styles.divider} />
        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
          <span>Total</span>
          <span>₹{total.toLocaleString('en-IN')}</span>
        </div>
        <button className={styles.checkoutBtn}>
          Proceed to checkout
        </button>
      </div>
    </div>
  );
};
