import { useState } from "react";
import "./Cart.css";

export default function Cart({ carrito, quitar }) {
  const [abierto, setAbierto] = useState(false);
  const total = carrito.reduce((acc, p) => acc + p.precio, 0);

  return (
    <div className={`cart ${abierto ? "open" : ""}`}>
      {/* Botón toggle */}
      <button className="toggle-btn" onClick={() => setAbierto(!abierto)}>
        {abierto ? "Cerrar Carrito" : `Carrito (${carrito.length})`}
      </button>

      {/* Contenido desplegable */}
      {abierto && (
        <div className="cart-content">
          <h2>Carrito</h2>
          {carrito.length === 0 && <p>Vacío</p>}
          <ul>
            {carrito.map((p, i) => (
              <li key={i}>
                {p.nombre} - ${p.precio}
                <button onClick={() => quitar(i)}>X</button>
              </li>
            ))}
          </ul>
          <h3>Total: ${total}</h3>
          <button disabled={carrito.length === 0}>Finalizar Compra</button>
        </div>
      )}
    </div>
  );
}
