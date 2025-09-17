import Carousel from "../Components/Carousel";
import "./Pages.css";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="page-title">Bienvenido a Mi Tienda</h1>
      <p className="subtitle">
        Encuentra los mejores productos de tecnología al mejor precio.
      </p>

      {/* Carrusel */}
      <div className="carousel-container">
        <Carousel />
      </div>

      {/* Políticas */}
      <section className="politicas">
        <h2>Nuestras Políticas</h2>
        <ul>
          <li>📦 Envíos gratuitos a todo el país en compras superiores a $200.</li>
          <li>🔒 Garantía de 1 año en todos nuestros productos.</li>
          <li>↩️ Devoluciones fáciles en un plazo de 15 días.</li>
          <li>💳 Pagos 100% seguros con tarjetas y transferencias.</li>
        </ul>
      </section>
    </div>
  );
}
