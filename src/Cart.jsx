import { useNavigate } from "react-router-dom";

function Cart({ cart, clearCart }) {
  const navigate = useNavigate();

  // Calcular total
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      <h1>Carrito</h1>

      {cart.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          <ul>
            {cart.map((p, index) => (
              <li key={index}>
                {p.name} - ${p.price}
              </li>
            ))}
          </ul>

          <h3>Total: ${total}</h3>

          <button onClick={clearCart}>
            Vaciar carrito
          </button>

          <button onClick={() => navigate("/products")}>
            Seguir comprando
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;

