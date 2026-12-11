
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/slices/cartSlice";

import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.success("Product removed from cart!");
  };

  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecrease = (item) => {
    if (item.quantity <= 1) {
      toast.error("Minimum quantity is 1!");
      return;
    }

    dispatch(decreaseQuantity(item.id));
  };

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="cart-container">

      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some cameras to your cart.</p>

          <button onClick={() => navigate("/products")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">

            {cartItems.map((item) => (
              <div className="cart-card" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />

                <div className="cart-details">

                  <h2>{item.name}</h2>

                  <p>{item.brand}</p>

                  <h3>
                    ₹{item.price.toLocaleString("en-IN")}
                  </h3>

                  <div className="quantity-controls">

                    <button
                      onClick={() => handleDecrease(item)}
                    >
                      −
                    </button>

                    <span>{item.quantity || 1}</span>

                    <button
                      onClick={() => handleIncrease(item.id)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <h3>
              Total: ₹{totalPrice.toLocaleString("en-IN")}
            </h3>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

            <button
              className="continue-shopping"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
