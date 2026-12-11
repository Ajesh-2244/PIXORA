
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

import { loginSuccess } from "../redux/slices/authSlice";

import "./Login.css";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/users?email=${encodeURIComponent(email)}`
      );

      const user = response.data.find(
        (item) => item.password === password
      );

      if (!user) {
        toast.error("Invalid email or password!");
        return;
      }

      dispatch(loginSuccess(user));

      toast.success("Login successful!");

      navigate("/");
    } catch (error) {
      toast.error("Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <form className="login-form" onSubmit={handleLogin}>

        <h2>Welcome Back</h2>

        <p>Login to your PIXORA account</p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account?{" "}
          <Link to="/Signup">Register</Link>
        </p>

      </form>

    </div>
  );
}

export default Login;
