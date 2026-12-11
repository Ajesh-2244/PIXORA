
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createOrder } from "../services/orderService";
import { updateProductStock } from "../services/productService";
import { removeFromCart } from "../redux/slices/cartSlice";

import "./Checkout.css";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);
  const user = useSelector((state) => state.auth.user);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    try {
      setLoading(true);

      // Update product stock
      for (const item of cartItems) {
        await updateProductStock(item.id, item.quantity);
      }

      // Prepare order details
      const orderData = {
        customerName: name,
        email: email,
        phone: phone,
        address: address,
        products: cartItems,
        totalAmount: total,
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

      // Save order
      await createOrder(orderData);

      // Clear cart
      cartItems.forEach((item) => {
        dispatch(removeFromCart(item.id));
      });

      toast.success("Order placed successfully!");

      navigate("/order-success");

    } catch (error) {
      console.log("Checkout Error:", error);
      toast.error(error.message || "Order failed! Please try again.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">

      <div className="checkout-container">

        <div className="checkout-heading">
          <h1>Secure Checkout</h1>
          <p>Complete your details to place your order.</p>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>

          {/* LEFT SIDE - DELIVERY DETAILS */}

          <div className="checkout-details">

            <div className="section-heading">
              <span className="section-number">01</span>
              <div>
                <h2>Delivery Details</h2>
                <p>Where should we deliver your camera?</p>
              </div>
            </div>

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Phone Number</label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <label>Delivery Address</label>

            <textarea
              placeholder="Enter your complete delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />

            <div className="delivery-note">
              <span>📦</span>
              <p>
                Please provide the correct delivery details
                to ensure successful delivery.
              </p>
            </div>

          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}

          <div className="order-summary">

            <div className="section-heading">
              <span className="section-number">02</span>
              <div>
                <h2>Order Summary</h2>
                <p>Review your selected cameras.</p>
              </div>
            </div>

            <div className="summary-count">
              {totalQuantity} Items in your cart
            </div>

            <div className="checkout-products">

              {cartItems.map((item) => (
                <div className="checkout-item" key={item.id}>

                  <div className="checkout-product-image">
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  </div>

                  <div className="checkout-product-info">
                    <h3>{item.name}</h3>

                    <p>Quantity: {item.quantity}</p>

                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </strong>
                  </div>

                </div>
              ))}

            </div>

            <div className="summary-calculation">

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <span className="free-delivery">Free</span>
              </div>

              <div className="summary-total">
                <h3>Total Amount</h3>

                <h3>
                  ₹{total.toLocaleString("en-IN")}
                </h3>
              </div>

            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={loading || cartItems.length === 0}
            >
              {loading ? "Placing Order..." : "Place Order →"}
            </button>

            <p className="secure-message">
              🔒 Your order details are securely processed.
            </p>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Checkout;
