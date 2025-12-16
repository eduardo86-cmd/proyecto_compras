import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./Home";
import Products from "./Products";
import ProductDetail from "./ProductDetaill";
import Cart from "./Cart";
import Login from "./Login";
import Register from "./Register";
import NotFound from "./NouFound";
import Navbar from "./Navbar";

function App() {
  const [cart, setCart] = useState([]);

  const agregar = (producto) => {
    setCart([...cart, producto]);
  };

  return (
    <BrowserRouter>
    <Navbar> </Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/productsDetail/:id"
          element={<ProductDetail agregar={agregar} />}
        />
        <Route path="/cart" element={<Cart cart={cart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
