import "./BrandCarousel.css";
import BrandCard from "./BrandCard";
import { useRef, useState, useEffect } from "react";

function BrandCarousel({ marcas }) {
  const carouselRef = useRef(null);

  const [enInicio, setEnInicio] = useState(true);
  const [enFinal, setEnFinal] = useState(false);

  //funcion para flecha derecha
  function moverDerecha() {
    carouselRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  }

  //funcion para flecha izquierda
  function moverIzquierda() {
    carouselRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  }

  //funcion para comprobar limites de visibilidad de las flechas
  function comprobarLimites() {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const estaEnInicio = carousel.scrollLeft <= 0;

    const estaEnFinla =
      carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 1;
    setEnInicio(enInicio);
    setEnFinal(enFinal);
  }

  useEffect(() => {
    requestAnimationFrame(() => {
      comprobarLimites();
    });
  }, [marcas]);

  return (
    <div className="brand-carousel">
      <div className="carousel-body">
        {!enInicio && (
          <button className="btn-arrow btn-arrow-left" onClick={moverIzquierda}>
            <i className="bi bi-arrow-left-short"></i>
          </button>
        )}
        <div
          ref={carouselRef}
          className="carousel-contain"
          onScroll={comprobarLimites}
        >
          {marcas.map((marca) => (
            <BrandCard key={marca.idMarca} marca={marca} />
          ))}
        </div>
        {!enFinal && (
          <button className="btn-arrow btn-arrow-right" onClick={moverDerecha}>
            <i className="bi bi-arrow-right-short"></i>
          </button>
        )}
      </div>
    </div>
  );
}

export default BrandCarousel;
