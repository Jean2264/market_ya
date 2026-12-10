import "./HomeSection.css";
import ProductSection from "./ProductSection";
import BenefitCarousel from "../beneficios/BenefitCarousel";
import BrandCarousel from "../brands/BrandCarousel";

function HomeSection({ seccion, beneficios, marcas }) {
  switch (seccion.tipo) {
    case "CARRUSEL_PRINCIPAL":
      return (
        <div className="home-section">
          <h2>{seccion.titulo}</h2>
          <p>seccion de carrusel principal</p>
        </div>
      );

    case "BENEFICIOS":
      return (
        <section className="home-section">
          <h2>{seccion.titulo}</h2>
          <BenefitCarousel beneficios={beneficios} />
        </section>
      );

    case "MARCAS":
      return (
        <section className="home-section">
          <h2>{seccion.titulo}</h2>
          <BrandCarousel marcas={marcas} />
        </section>
      );

    case "PRODUCTOS":
      return <ProductSection seccion={seccion} />;

    default:
      return null;
  }
}

export default HomeSection;
