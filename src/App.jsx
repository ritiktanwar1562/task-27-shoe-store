import { useState } from "react";
import nike from "./assets/nike.jpg";
import adidas from "./assets/adidas.jpg";
import puma from "./assets/puma.jpg";
import "./App.css";

function App() {
  const shoes = [
    {
      id: 1,
      name: "Nike Air",
      price: 5000,
      image: nike,
    },
    {
      id: 2,
      name: "Adidas Run",
      price: 4000,
      image: adidas,
    },
    {
      id: 3,
      name: "Puma Sport",
      price: 3500,
      image: puma,
    },
  ];
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    setCart([...cart, shoe]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <nav className="navbar">
  <h1>Shoe Store</h1>
  <ul>
    <li>Home</li>
    <li>Category</li>
    <li>About</li>
  </ul>
</nav>
      <div className="products">
        <h2>Shoes Store</h2>

        {shoes.map((shoe) => (
          <div key={shoe.id} className="card">
            <img src={shoe.image} alt={shoe.name} />
            <h3>{shoe.name}</h3>
            <p>₹{shoe.price}</p>
            <button onClick={() => addToCart(shoe)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Shopping Cart</h2>

        {cart.map((item, index) => (
          <div key={index}>
            <p>
              {item.name} - ₹{item.price}
            </p>

            <button onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </div>
        ))}

        <h3>Total: ₹{total}</h3>
      </div>
    </div>
  );
}

export default App;