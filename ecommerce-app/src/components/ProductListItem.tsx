import React from 'react';
import type { Product } from '../types';
import { useStore } from '../store/useStore';
import styles from './ProductListItem.module.css';

interface ProductListItemProps {
  product: Product;
}

export const ProductListItem: React.FC<ProductListItemProps> = ({ product }) => {
  const { addToCart, navigate } = useStore();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className={styles.item} onClick={() => navigate('product', product.id)}>
      <div className={styles.imageContainer}>
        <div className={styles.emoji}>{product.image}</div>
      </div>
      
      <div className={styles.details}>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.stock}>{product.stock} in stock</span>
        </div>
      </div>

      <div className={styles.actions}>
        <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
        <button className={styles.addButton} onClick={handleAdd}>
          + Add
        </button>
      </div>
    </div>
  );
};
