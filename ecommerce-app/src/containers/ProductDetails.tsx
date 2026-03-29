import React, { useEffect, useState } from 'react';
import { ChevronLeft, Star, Minus, Plus, Heart } from 'lucide-react';
import { useStore } from '../store/useStore';
import styles from './ProductDetails.module.css';

export const ProductDetails: React.FC = () => {
  const { products, selectedProductId, navigate, addToCart, fetchProducts } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'about' | 'specifications' | 'reviews'>('specifications');

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  const product = products.find(p => p.id === selectedProductId);

  if (!product) {
    return <div className={styles.loading}>Product not found</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const renderStars = (rating: number = 0) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={16} 
          className={i <= Math.round(rating) ? styles.starFilled : styles.starEmpty} 
          fill={i <= Math.round(rating) ? "currentColor" : "none"}
        />
      );
    }
    return stars;
  };

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate('home')}>
        <ChevronLeft size={20} /> Back to products
      </button>

      <div className={styles.content}>
        <div className={styles.imageSection}>
          <div className={styles.emoji}>{product.image}</div>
        </div>

        <div className={styles.detailsSection}>
          <h1 className={styles.title}>{product.title}</h1>
          
          <div className={styles.ratingInfo}>
            <div className={styles.stars}>{renderStars(product.rating)}</div>
            <span className={styles.reviewsText}>{product.rating} • {product.reviews} reviews</span>
          </div>

          <div className={styles.price}>₹{product.price.toLocaleString('en-IN')}</div>

          <div className={styles.metaCards}>
            <div className={styles.metaCard}>
              <span className={styles.metaLabel}>Category</span>
              <span className={styles.metaValue}>{product.category}</span>
            </div>
            <div className={styles.metaCard}>
              <span className={styles.metaLabel}>Availability</span>
              <span className={styles.stockValue}>{product.stock} in stock</span>
            </div>
          </div>

          <div className={styles.actions}>
            <div className={styles.quantitySelector}>
              <button 
                className={styles.qtyBtn} 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={16} />
              </button>
              <span className={styles.qty}>{quantity}</span>
              <button 
                className={styles.qtyBtn} 
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus size={16} />
              </button>
            </div>
            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
              Add to cart
            </button>
            <button className={styles.wishlistBtn}>
              <Heart size={20} />
            </button>
          </div>

          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'about' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('about')}
            >
              About
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'specifications' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('specifications')}
            >
              Specifications
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'reviews' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviews})
            </button>
          </div>

          <div className={styles.tabContent}>
            {activeTab === 'specifications' && product.specifications && (
              <div className={styles.specsTable}>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className={styles.specRow}>
                    <span className={styles.specLabel}>{key}</span>
                    <span className={styles.specValue}>{value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'about' && (
              <p className={styles.aboutText}>Details about {product.title} would go here.</p>
            )}
            {activeTab === 'reviews' && (
              <p className={styles.aboutText}>Customer reviews would go here.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
