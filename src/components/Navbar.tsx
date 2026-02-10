import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="flex gap-4 p-4 bg-gray-200">
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>
      </nav>
    </>
  );
};

export default Navbar;
