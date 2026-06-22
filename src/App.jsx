// App.jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

function ProductsPage() {
  const { cartItems, addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "Laptop",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200",
    },
    {
      id: 2,
      name: "Mobile",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200",
    },
  ];

  return (
    <div>
      <h2>Day-39  Miniproject-3Products Page</h2>

      {products.map((product) => (
        <div key={product.id}>
          <img src={product.image} alt={product.name} width="120" />
          <p>{product.name}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}

      <h3>Products Added: {cartItems.length}</h3>
    </div>
  );
}

function CartPage() {
  const { cartItems } = useContext(CartContext);

  return (
    <div>
      <h2>Cart Page</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index}>
            <img src={item.image} alt={item.name} width="120" />
            <p>{item.name}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart }}>
      <h1>Cart Management - React Context API</h1>

      <ProductsPage />
      <hr />
      <CartPage />
    </CartContext.Provider>
  );
}