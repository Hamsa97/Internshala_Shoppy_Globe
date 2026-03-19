import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearch } from "../redux/searchSlice";

function Header() {
  const dispatch = useDispatch();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">
        ShoppyGlobe
      </Link>

      <div className="ms-auto d-flex gap-3">
        <Link className="btn btn-outline-light" to="/">
          Home
        </Link>
        <Link className="btn btn-outline-warning" to="/cart">
          Cart
        </Link>

        <input
          className="form-control"
          style={{ width: "200px" }}
          type="text"
          placeholder="Search..."
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
      </div>
      <button className="btn btn-success">Check</button>
    </nav>
  );
}

export default Header;
