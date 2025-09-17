import "./CardProducto.css";

export default function CardProducto({ producto, onAgregar }) {
  return (
    <div className="card-producto">
      <img src={producto.imagen} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p>${producto.precio}</p>
      {onAgregar && (
        <button className="btn add-cart-btn" onClick={() => onAgregar(producto)}>
          Agregar al carrito
        </button>
      )}
    </div>
  );
}
