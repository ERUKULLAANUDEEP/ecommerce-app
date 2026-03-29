import React from 'react';
import type { Product } from '../types';
import { useStore } from '../store/useStore';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, navigate } = useStore();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className={styles.card} onClick={() => navigate('product', product.id)}>
      <div className={styles.imageContainer}>
        <div className={styles.emoji}>{product.image}</div>
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{product.title}</h3>
          {product.isNew && <span className={styles.newBadge}>new</span>}
        </div>
        <p className={styles.category}>{product.category}</p>
        <div className={styles.footer}>
          <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
          <button className={styles.addButton} onClick={handleAdd}>
            + Add
          </button>
        </div>
      </div>
    </div>
  );
};
