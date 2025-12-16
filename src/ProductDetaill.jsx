import { useParams, useNavigate } from "react-router-dom";

function ProductDetail({ agregar }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const productos = [
    { id: 1, name: "camisa", price: 10000 },
    { id: 2, name: "Pantalon", price: 20000 },
    { id: 3, name: "zapatillas", price: 30000 },
    { id: 4, name: "bicicleta", price: 40000 },
    { id: 5, name: "carro", price: 50000 },
    { id: 6, name: "moto", price: 60000 },
  ];


  const producto = productos.find(p => p.id === Number(id));

 
  if (!producto) {
    return <h2>Producto no encontrado</h2>;
  }

  const carrito = () => {
    agregar(producto);
    navigate("/cart");
  };

  return (
    <div>
      <h1>Detalle del producto</h1>
      <p><strong>ID:</strong> {producto.id}</p>
      <p><strong>Nombre:</strong> {producto.name}</p>
      <p><strong>Precio:</strong> ${producto.price}</p>

      <button onClick={carrito}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ProductDetail;

