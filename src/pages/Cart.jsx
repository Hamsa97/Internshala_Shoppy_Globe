import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

function Cart() {
  const cart = useSelector((state) => state.cart);

  if (cart.length === 0)
    return <h2 className="text-center mt-4">Cart is empty</h2>;

  return (
    <div className="mt-4">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <Link to="/checkout">
        <button className="btn btn-success mt-3">Proceed to Checkout</button>
      </Link>
    </div>
  );
}

export default Cart;
