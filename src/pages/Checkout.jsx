import { useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOrder = () => {
    alert("Order placed");
    dispatch(clearCart());
    navigate("/");
  };

  return (
    <div className="card p-4 mt-4 shadow">
      <h2>Checkout</h2>

      <input className="form-control mb-3" placeholder="Name" />
      <input className="form-control mb-3" placeholder="Address" />

      <button className="btn btn-primary" onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;
