
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import { addToCart } from "../redux/slices/cartSlice";
import { addToWishlist } from "../redux/slices/wishlistSlice";

import "./ProductCard.css";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      toast.error("Please login to add products to cart!");
      navigate("/login");
      return;
    }

    if (isOutOfStock) {
      toast.error("Sorry! This product is out of stock.");
      return;
    }

    dispatch(addToCart(product));
    toast.success("Added to Cart!");
  };

  const handleAddToWishlist = () => {
    if (!isLoggedIn) {
      toast.error("Please login to add products to wishlist!");
      navigate("/login");
      return;
    }

    dispatch(addToWishlist(product));
    toast.success("Added to Wishlist!");
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </Link>

      <div className="product-info">

        {isOutOfStock ? (
          <span className="out-of-stock-badge">
            Out of Stock
          </span>
        ) : (
          <p className="stock-available">
            In Stock: {product.stock}
          </p>
        )}

        <Link
          to={`/products/${product.id}`}
          className="product-title"
        >
          <h2>{product.name}</h2>
        </Link>

        <p>{product.brand}</p>

        <h3>₹{product.price.toLocaleString("en-IN")}</h3>

        <p>⭐ {product.rating}</p>

        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={isOutOfStock ? "disabled-cart-btn" : ""}
        >
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </button>

        <button
          className="wishlist-btn"
          onClick={handleAddToWishlist}
        >
          ♡ Add to Wishlist
        </button>

      </div>
    </div>
  );
}

export default ProductCard;
