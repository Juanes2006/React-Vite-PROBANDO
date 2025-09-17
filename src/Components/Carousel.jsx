import { useState, useEffect } from "react";
import "./Carousel.css";

const imagenes = [
  "/laptop.jpeg",
  "/mouse.webp",
  "/monitor.jpeg"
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
