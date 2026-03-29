import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import styles from './AllProducts.module.css';

export const AllProducts: React.FC = () => {
  const { products, isLoading, error, fetchProducts } = useStore();

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  if (isLoading) return <div className={styles.loading}>Loading products...</div>;
  if (error) return <div className={styles.error}>Error: {error}</div>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>ALL PRODUCTS ({products.length})</h2>
      <div className={styles.grid}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
