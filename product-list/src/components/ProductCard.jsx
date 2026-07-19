function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
      />

      <div className="card-body">
        <h5>{product.name}</h5>

        <p>₹{product.price}</p>

        <p>{product.category}</p>

        <p>⭐ {product.rating}</p>

        <button
          className="btn btn-primary"
          onClick={() =>
            console.log(product.name)
          }
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;