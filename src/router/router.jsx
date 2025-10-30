import { createBrowserRouter } from "react-router-dom";
import Hero from "../components/Hero";
import Login from "../components/Auth/Login";
import Signup from "../components/Auth/Signup";
import Dashboard from "../components/Dashboard";
import Tickets from "../components/Tickets";

const router = createBrowserRouter([
  { path: "/", element: <Hero /> },
  { path: "/auth/login", element: <Login /> },
  { path: "/auth/signup", element: <Signup /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/tickets", element: <Tickets /> },
]);

export default router;
