import "./BrandCarousel.css";
import BrandCard from "./BrandCard";
import { useRef, useState, useEffect } from "react";

function BrandCarousel({ marcas = [] }) {
  const carouselRef = useRef(null);

  const [enInicio, setEnInicio] = useState(true);
  const [enFinal, setEnFinal] = useState(false);

  function moverDerecha() {
    carouselRef.current?.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  }

  function moverIzquierda() {
    carouselRef.current?.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  }

  function comprobarLimites() {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const inicio = carousel.scrollLeft <= 1;

    const final =
      carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 1;

    setEnInicio(inicio);
    setEnFinal(final);
  }

  useEffect(() => {
    requestAnimationFrame(comprobarLimites);
  }, [marcas]);

  return (
    <div className="brand-carousel">
      {!enInicio && (
        <button
          className="brand-arrow brand-arrow-left"
          onClick={moverIzquierda}
        >
          <i className="bi bi-chevron-left"></i>
        </button>
      )}

      <div
        ref={carouselRef}
        className="brand-carousel-track"
        onScroll={comprobarLimites}
      >
        {marcas.map((marca) => (
          <BrandCard key={marca.idmarca} marca={marca} />
        ))}
      </div>

      {!enFinal && (
        <button
          className="brand-arrow brand-arrow-right"
          onClick={moverDerecha}
        >
          <i className="bi bi-chevron-right"></i>
        </button>
      )}
    </div>
  );
}

export default BrandCarousel;
