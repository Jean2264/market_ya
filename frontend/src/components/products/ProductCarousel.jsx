import "./ProductCarousel.css";
import ProductCard from "./ProductCard";

function ProductCarousel({ productos = [] }) {
  return (
    <div className="carousel-body">
      {productos.map((producto) => (
        <ProductCard key={producto.id} producto={producto} />
      ))}
    </div>
  );
}

export default ProductCarousel;
