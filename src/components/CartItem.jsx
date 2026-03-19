import { useDispatch } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty } from "../redux/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="card mb-3 p-3 shadow-sm">
      <h5>{item.title}</h5>

      <div className="d-flex justify-content-between align-items-center">
        <div>
          <button
            className="btn btn-secondary btn-sm me-2"
            onClick={() => dispatch(decreaseQty(item.id))}
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            className="btn btn-secondary btn-sm ms-2"
            onClick={() => dispatch(increaseQty(item.id))}
          >
            +
          </button>
        </div>

        <button
          className="btn btn-danger"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
