import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

function ProductItem({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <Link
          to={`/product/${product.id}`}
          className="text-decoration-none text-dark"
        >
          <img src={product.thumbnail} className="card-img-top" />
          <div className="card-body">
            <h5 className="card-title">{product.title}</h5>
            <p className="text-success fw-bold">₹{product.price}</p>
          </div>
        </Link>

        <div className="card-footer text-center">
          <button
            className="btn btn-primary w-100"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
