import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useStore } from '../store/useStore';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const { cart, searchQuery, setSearchQuery, navigate, currentView } = useStore();

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    // If we're not on home and start searching, maybe we should navigate to home?
    // Based on the screenshots, the search just happens. Wait, there's a search view.
    // If they type, maybe they are filtered on the 'home' view but it looks like a list.
    // The screenshot 4 says "4 RESULTS FOR 'HE'" and is in "All products" tab but shows a list instead of grid.
    if (value && currentView !== 'home') {
      navigate('home');
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={() => navigate('home')}>
          shop<span>green</span>
        </div>
        
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearch}
            className={styles.searchInput}
          />
        </div>
        
        <button 
          className={styles.cartButton}
          onClick={() => navigate('cart')}
        >
          <ShoppingCart size={20} />
          <span>Cart</span>
          {cartItemsCount > 0 && (
            <span className={styles.badge}>{cartItemsCount}</span>
          )}
        </button>
      </div>

      <nav className={styles.nav}>
        <div className={styles.container}>
          <button 
            className={`${styles.tab} ${currentView === 'home' ? styles.activeTab : ''}`}
            onClick={() => navigate('home')}
          >
            All products
          </button>
          <button 
            className={`${styles.tab} ${currentView === 'cart' ? styles.activeTab : ''}`}
            onClick={() => navigate('cart')}
          >
            Cart
          </button>
          <button className={styles.tab}>+ Add product</button>
        </div>
      </nav>
    </header>
  );
};
