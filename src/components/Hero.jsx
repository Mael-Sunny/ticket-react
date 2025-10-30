import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <main className="hero">
      <h1>Ticket Management App</h1>
      <p>Manage your tickets efficiently!</p>

      <Link to="/auth/login" className="btn">Login</Link>
      <Link to="/auth/signup" className="btn">Get Started</Link>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#6366f1"
          fillOpacity="1"
          d="M0,192L60,181.3C120,171,240,149,360,165.3C480,181,600,235,720,256C840,277,960,267,1080,234.7C1200,203,1320,149,1380,122.7L1440,96L1440,320L1380,320
          C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320
          C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>

      <div className="circle-decor"></div>

      <footer>
        Ticket Management App &copy; 2025
      </footer>
    </main>
  );
}

