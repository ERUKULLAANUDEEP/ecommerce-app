import React from 'react';
import { X, Minus, Plus } from 'lucide-react';
import type { CartItem } from '../types';
import { useStore } from '../store/useStore';
import styles from './CartItemComponent.module.css';

interface CartItemProps {
  item: CartItem;
}

export const CartItemComponent: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useStore();

  return (
    <div className={styles.item}>
      <div className={styles.imageContainer}>
        <div className={styles.emoji}>{item.image}</div>
      </div>
      
      <div className={styles.details}>
        <h3 className={styles.title}>{item.title}</h3>
        <span className={styles.pricePerItem}>₹{item.price.toLocaleString('en-IN')} each</span>
      </div>

      <div className={styles.controls}>
        <div className={styles.quantitySelector}>
          <button 
            className={styles.qtyBtn} 
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            <Minus size={14} />
          </button>
          <span className={styles.qty}>{item.quantity}</span>
          <button 
            className={styles.qtyBtn} 
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <Plus size={14} />
          </button>
        </div>

        <span className={styles.totalPrice}>
          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
        </span>

        <button 
          className={styles.removeBtn}
          onClick={() => removeFromCart(item.id)}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
