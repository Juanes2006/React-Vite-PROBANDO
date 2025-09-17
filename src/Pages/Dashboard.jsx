import { useState } from "react";
import "./Pages.css";

export default function Dashboard() {
  const [productos, setProductos] = useState([
    { id: 1, nombre: "Laptop", precio: 2500 },
    { id: 2, nombre: "Mouse", precio: 50 },
  ]);

  const [nuevo, setNuevo] = useState({ nombre: "", precio: "" });

  function agregarProducto(e) {
    e.preventDefault();
    if (!nuevo.nombre.trim() || !nuevo.precio || nuevo.precio <= 0) return;
    setProductos([...productos, { id: Date.now(), ...nuevo }]);
    setNuevo({ nombre: "", precio: "" });
  }

  function eliminarProducto(id) {
    setProductos(productos.filter((p) => p.id !== id));
  }

  return (
    <div className="dashboard-container">
      <h1 className="page-title">📊 Dashboard - CRUD Productos</h1>
      
      {/* Formulario */}
      <form onSubmit={agregarProducto} className="form">
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio"
          value={nuevo.precio}
          onChange={(e) => setNuevo({ ...nuevo, precio: Number(e.target.value) })}
        />
        <button type="submit" className="btn primary">Agregar</button>
      </form>

      {/* Tabla */}
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td>
                <button
                  className="btn danger"
                  onClick={() => eliminarProducto(p.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
