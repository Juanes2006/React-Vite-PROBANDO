import { useState, useEffect } from "react";
import "./Carousel.css";

const imagenes = [
  "src/assets/laptop.jpeg",
  "src/assets/mouse.webp",
  "src/assets/monitor.jpeg"
];
export default function Carousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % imagenes.length);
    }, 3000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">
      <img src={imagenes[index]} alt="producto" className="carousel-img" />
    </div>
  );
}
