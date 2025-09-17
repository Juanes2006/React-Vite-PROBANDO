import { useState } from "react";
import CardProducto from "../Components/CardProducto";
import "./Pages.css";

const productos = [
  { id: 1, nombre: "Laptop", precio: 2500, imagen: "src/assets/laptop.jpeg", categoria: "tecnologia" },
  { id: 2, nombre: "Mouse", precio: 50, imagen: "src/assets/mouse.webp", categoria: "tecnologia" },
  { id: 3, nombre: "Monitor", precio: 700, imagen: "src/assets/monitor.jpeg", categoria: "tecnologia" },
];

export default function Productos() {
  const [filtro, setFiltro] = useState("all");

  const productosFiltrados =
    filtro === "all" ? productos : productos.filter((p) => p.categoria === filtro);

  return (
    <div className="container">
      <h1 className="page-title">Nuestros Productos</h1>

      {/* Dropdown con categorías de relleno */}
      <h3>Filtro de Busqueda</h3>
      <select
  className="dropdown"
  value={filtro}
  onChange={(e) => setFiltro(e.target.value)}
>
  <option value="all">Todos</option>
  <option value="tecnologia">Tecnología</option>
  <option value="hogar">Hogar</option>
  <option value="ropa">Ropa</option>
  <option value="accesorios">Accesorios</option>
</select>


      <div className="productos-grid">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((p) => <CardProducto key={p.id} producto={p} />)
        ) : (
          <p>No hay productos en esta categoría.</p>
        )}
      </div>
    </div>
  );
}
