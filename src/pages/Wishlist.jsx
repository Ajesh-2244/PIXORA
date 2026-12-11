
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { removeFromWishlist } from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";

import "./Wishlist.css";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success("Product added to cart!");
  };

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
    toast.success("Product removed from wishlist!");
  };

  // Empty Wishlist
  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">

        <h1>My Wishlist</h1>

        <div className="empty-wishlist">

          <div className="empty-heart">
            ♡
          </div>

          <p className="empty-label">
            PIXORA / YOUR COLLECTION
          </p>

          <h2>Your Wishlist is Empty</h2>

          <p className="empty-description">
            You haven't saved any cameras yet.
            Explore our premium collection and
            save your favourite cameras here.
          </p>

          <Link to="/products" className="explore-wishlist-btn">
            Explore Cameras <span>→</span>
          </Link>

          <p className="wishlist-note">
            YOUR PERFECT CAMERA IS WAITING FOR YOU.
          </p>

        </div>

      </div>
    );
  }

  // Wishlist Products
  return (
    <div className="wishlist-page">

      <h1>My Wishlist</h1>

      <p className="wishlist-subtitle">
        Your favourite cameras, all in one place.
      </p>

      <div className="wishlist-container">

        {wishlistItems.map((item) => (
          <div className="wishlist-item" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h2>{item.name}</h2>

            <p>{item.brand}</p>

            <h3>
              ₹{item.price.toLocaleString("en-IN")}
            </h3>

            <button onClick={() => handleAddToCart(item)}>
              Add to Cart
            </button>

            <button
              className="wishlist-remove"
              onClick={() => handleRemove(item.id)}
            >
              Remove
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Wishlist;
