export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  isNew?: boolean;
  stock: number;
  image: string;
  rating?: number;
  reviews?: number;
  specifications?: Record<string, string>;
}

export interface CartItem extends Product {
  quantity: number;
}
