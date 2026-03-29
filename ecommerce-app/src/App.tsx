import { Header } from './components/Header';
import { AllProducts } from './containers/AllProducts';
import { ProductDetails } from './containers/ProductDetails';
import { Cart } from './containers/Cart';
import { SearchResults } from './containers/SearchResults';
import { useStore } from './store/useStore';
import './App.css';

function App() {
  const { currentView, searchQuery } = useStore();

  const renderContent = () => {
    if (searchQuery && currentView === 'home') {
      return <SearchResults />;
    }

    switch (currentView) {
      case 'home':
        return <AllProducts />;
      case 'product':
        return <ProductDetails />;
      case 'cart':
        return <Cart />;
      default:
        return <AllProducts />;
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
