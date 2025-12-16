import { useNavigate } from "react-router-dom";

function Products() {
 const navigate = useNavigate();

 const productos = [
    { id: 1, name: "camisa", price: 10000 },
    { id: 2, name: "Pantalon", price: 20000 },
    { id: 3, name: "zapatillas", price: 30000 },
    { id: 4, name: "bicicleta", price: 40000 },
    { id: 5, name: "carro", price: 50000 },
    { id: 6, name: "moto", price: 60000 },
  ];

  

  return (
    <div>
      <h1>Listado Productos</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {productos.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>
                <button onClick={() => navigate(`/productsDetail/${p.id}`)}>
                  Ver detalle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;
