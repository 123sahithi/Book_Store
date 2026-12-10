import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (book) => {
    setCart((prev) => [...prev, book]);
    alert('Book add to cart')
  };

  const removeFromCart = (indexToRemove) => {
    setCart((prev) => prev.filter((_, index) => index !== indexToRemove));
    alert('Book removed from cart')
  };

  const clear = () => {
    setCart([])
  }

  const getBookPrice = (book, index) => {
  const seed = book.cover_i || index + 1;
  return 199 + (seed % 5) * 100; 
  };


  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart,getBookPrice,clear}}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
