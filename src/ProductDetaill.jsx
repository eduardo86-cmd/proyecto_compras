import { useParams, useNavigate } from "react-router-dom";

function ProductDetail({ agregar }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const productos = [
    { id: 1, name: "Producto 1", price: 10000 },
    { id: 2, name: "Producto 2", price: 20000 },
    { id: 3, name: "Producto 3", price: 30000 },
    { id: 4, name: "Producto 4", price: 40000 },
    { id: 5, name: "Producto 5", price: 50000 },
    { id: 6, name: "Producto 6", price: 60000 },
  ];

  // id llega como string → convertir
  const producto = productos.find(p => p.id === Number(id));

  // Protección contra undefined
  if (!producto) {
    return <h2>Producto no encontrado</h2>;
  }

  const handleAddToCart = () => {
    agregar(producto);
    navigate("/cart");
  };

  return (
    <div>
      <h1>Detalle del producto</h1>
      <p><strong>ID:</strong> {producto.id}</p>
      <p><strong>Nombre:</strong> {producto.name}</p>
      <p><strong>Precio:</strong> ${producto.price}</p>

      <button onClick={handleAddToCart}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ProductDetail;

