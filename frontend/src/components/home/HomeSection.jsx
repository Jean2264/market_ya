import "./HomeSection.css";
import ProductSection from "./ProductSection";

function HomeSection({ seccion }) {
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
          <p>Aquí irá la sección de beneficios</p>
        </section>
      );

    case "MARCAS":
      return (
        <section className="home-section">
          <h2>{seccion.titulo}</h2>
          <p>Aquí irá la sección de marcas</p>
        </section>
      );

    case "PRODUCTOS":
      return <ProductSection seccion={seccion} />;

    default:
      return null;
  }
}

export default HomeSection;
