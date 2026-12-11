


import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { getOrdersByEmail } from "../services/orderService";

import "./OrderHistory.css";

function OrderHistory() {
  const user = useSelector((state) => state.auth.user);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        const data = await getOrdersByEmail(user.email);

        setOrders(data);
      } catch (err) {
        console.log(err);
        setError("Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchOrders();
    }
  }, [user]);

  if (loading) {
    return <h2>Loading your orders...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="order-history">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <h2>Order #{order.id}</h2>

                <span className="order-status">
                  {order.status}
                </span>
              </div>

              <p>
                Date:{" "}
                {new Date(order.createdAt).toLocaleDateString("en-IN")}
              </p>

              <div className="ordered-products">
                {order.products.map((item) => (
                  <div
                    className="ordered-product"
                    key={item.id}
                  >
                    <img src={item.image} alt={item.name} />

                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.brand}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>
                        ₹
                        {(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-total">
                Total: ₹
                {order.totalAmount.toLocaleString("en-IN")}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
