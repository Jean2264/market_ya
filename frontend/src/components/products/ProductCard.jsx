import "./ProductCard.css";

function ProductCard({ producto }) {
  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={producto.imagen}
        alt={producto.nombre}
      />

      <div>
        <p className="product-card__brand"> {producto.marca} </p>
        <h3 className="product-card__name"> {producto.nombre} </h3>
        <p className="product-card__price"> ${producto.precio} </p>
      </div>
    </article>
  );
}

export default ProductCard;
