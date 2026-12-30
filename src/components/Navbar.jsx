import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>ShopNest</h2>

      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/cart">Cart</NavLink>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/register">Register</NavLink>
    </nav>
  );
}

export default Navbar;