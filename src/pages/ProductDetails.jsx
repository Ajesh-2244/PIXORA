
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { getProducts } from "../redux/slices/productsSlice";
import { addToCart } from "../redux/slices/cartSlice";

import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(getProducts());
    }
  }, [dispatch, products.length]);

  const product = products.find(
    (item) => String(item.id) === id
  );

  if (loading) return <h2>Loading product...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!product) return <h2>Product not found!</h2>;

  const increase = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      toast.error("Please login to add products to cart!");
      navigate("/login");
      return;
    }

    if (product.stock <= 0) {
      toast.error("This product is out of stock!");
      return;
    }

    dispatch(addToCart({ ...product, quantity }));
    toast.success("Product added to cart!");
  };

  const handleGoToCart = () => {
    if (!isLoggedIn) {
      toast.error("Please login to view your cart!");
      navigate("/login");
      return;
    }

    navigate("/cart");
  };

  return (
    <div className="product-details">

      {/* PRODUCT IMAGE */}

      <div className="product-image-section">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      {/* PRODUCT INFORMATION */}

      <div className="product-info">

        <p className="product-brand">
          {product.brand}
        </p>

        <h1>{product.name}</h1>

        <h2>
          ₹{product.price.toLocaleString("en-IN")}
        </h2>

        <div className="product-rating">
          ⭐ {product.rating} / 5
        </div>

        <hr />

        <h3>Camera Details</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-stock">
          <span>Availability</span>
          <strong>
            {product.stock > 0
              ? `In Stock (${product.stock})`
              : "Out of Stock"}
          </strong>
        </div>

        {product.stock > 0 ? (
          <>
            <h3>Select Quantity</h3>

            <div className="quantity-control">
              <button
                onClick={decrease}
                disabled={quantity <= 1}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                onClick={increase}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>

            <button
              className="add-cart-btn"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button
              className="go-cart-btn"
              onClick={handleGoToCart}
            >
              Go to Cart
            </button>
          </>
        ) : (
          <h3 className="out-stock">
            Out of Stock
          </h3>
        )}

      </div>
    </div>
  );
}

export default ProductDetails;
