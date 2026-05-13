import { Link } from "react-router-dom";

const Navbar = () => {
  const linkClass = "text-zinc-300 no-underline font-semibold hover:text-yellow-500 hover:-translate-y-0.5 transition-all duration-300 uppercase text-xs tracking-wider";

  return (
    <nav className="mt-5 flex justify-center flex-wrap gap-6">
      <Link className={linkClass} to="/">Home</Link>
      <Link className={linkClass} to="/dashboard">Dashboard</Link>
      <Link className={linkClass} to="/contact">Contact</Link>
      <Link className={linkClass} to="/login">Login</Link>
      <Link className={linkClass} to="/signup">Signup</Link>
      <Link className={linkClass} to="/about">About</Link>
      <Link className={linkClass} to="/properties">Properties</Link>
      <Link className={linkClass} to="/agents">Agents</Link>
      <Link className={linkClass} to="/cart">Cart</Link>
    </nav>
  );
};

export default Navbar;