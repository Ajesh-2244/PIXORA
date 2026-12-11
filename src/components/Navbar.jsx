
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { logout } from "../redux/slices/authSlice";

import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  
  const user = useSelector(
    (state) => state.auth.user
  );

  // Calculate cart quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  // Calculate wishlist count
  const wishlistCount = wishlistItems.length;

  // Logout function
  const handleLogout = () => {
    dispatch(logout());

    toast.success("Logged out successfully!");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        PIXORA
      </Link>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/wishlist">
          Wishlist ({wishlistCount})
        </Link>

        <Link to="/cart">
          Cart ({cartCount})
        </Link>

        {user ? (
          <>
            <Link to="/orders">
              My Orders
            </Link>

            <span className="welcome-user">
              Welcome, {user.name}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            Login
          </Link>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
