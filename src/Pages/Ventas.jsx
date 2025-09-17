import { useState } from "react";
import CardProducto from "../Components/CardProducto";
import Cart from "../Components/Cart";
import "./Pages.css";

const productos = [
  { id: 1, nombre: "Laptop", precio: 2500, imagen: "src/assets/laptop.jpeg" },
  { id: 2, nombre: "Mouse", precio: 50, imagen: "src/assets/mouse.webp" },
  { id: 3, nombre: "Monitor", precio: 700, imagen: "src/assets/monitor.jpeg" },
];

export default function Ventas() {
  const [carrito, setCarrito] = useState([]);

  function agregar(p) {
    setCarrito([...carrito, p]);
  }

  function quitar(i) {
    setCarrito(carrito.filter((_, idx) => idx !== i));
  }

  return (
    <div>
      <h1 className="page-title">Ventas</h1>
      <div className="grid">
        {productos.map((p) => (
          <CardProducto key={p.id} producto={p} onAgregar={() => agregar(p)} />
        ))}
      </div>
      <Cart carrito={carrito} quitar={quitar} />
    </div>
  );
}
