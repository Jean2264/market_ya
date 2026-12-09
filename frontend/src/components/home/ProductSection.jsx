import "./ProductSection.css";

import ProductCarousel from "../products/ProductCarousel";

function ProductSection({ seccion }) {
  return (
    <section className="home-section">
      <h2>{seccion.titulo}</h2>
      <ProductCarousel productos={[]} />
    </section>
  );
}

export default ProductSection;
