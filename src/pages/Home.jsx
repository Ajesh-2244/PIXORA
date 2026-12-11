
import { useSelector } from "react-redux";
import "./ProductDetails.css";
import "./Home.css";

function Home() {
  const user = useSelector((state) => state.auth.user);

  return (
    <section className="hero">

      <div className="hero-top">
        <span>◉ PIXORA</span>
        <span>PREMIUM CAMERA COLLECTION / 2026</span>
      </div>

      <div className="hero-heading">

        {user && (
          <p className="welcome-message">
            WELCOME TO PIXORA, {user.name.toUpperCase()}!
          </p>
        )}

        <p className="hero-tag">CAPTURE EVERY MOMENT</p>

        <h1>
          See the world.
          <br />
          <span>Your way.</span>
        </h1>

        <p className="hero-description">
          Discover premium cameras.
          Experience photography like never before.
        </p>
      </div>

      <div className="hero-camera">
        <div className="camera-glow"></div>

        <img
          src="/images/hero-camera.webp"
          alt="PIXORA premium camera"
        />

        <div className="camera-caption">
          <span>PIXORA / 001</span>
          <p>Designed for creators.</p>
        </div>
      </div>

      <div className="hero-bottom">
        <div>
          <span>01 / QUALITY</span>
          <h3>Premium Cameras</h3>
        </div>

        <div>
          <span>02 / EXPERIENCE</span>
          <h3>Capture Every Detail</h3>
        </div>

        <div>
          <span>03 / COLLECTION</span>
          <h3>Explore PIXORA</h3>
        </div>
      </div>

      <a href="#products" className="hero-button">
        EXPLORE COLLECTION <span>↗</span>
      </a>

    </section>
  );
}

export default Home;
