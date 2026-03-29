import React, { useEffect, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { ProductListItem } from '../components/ProductListItem';
import styles from './SearchResults.module.css';

export const SearchResults: React.FC = () => {
  const { products, searchQuery, fetchProducts } = useStore();

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    const query = searchQuery.toLowerCase();
    return products.filter(product => 
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        {filteredProducts.length} RESULT{filteredProducts.length !== 1 ? 'S' : ''} FOR "{searchQuery.toUpperCase()}"
      </h2>
      <div className={styles.list}>
        {filteredProducts.map(product => (
          <ProductListItem key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className={styles.noResults}>No products found matching your search.</div>
      )}
    </div>
  );
};
