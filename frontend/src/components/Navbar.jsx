import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h1 className="text-2xl font-bold text-primary">🍴 BiteBook</h1>
      <div className="flex gap-4">
        <Link to="/recipes" className="text-text hover:text-primary transition">
          Recipes
        </Link>
        <Link to="/about" className="text-text hover:text-primary transition">
          About
        </Link>
        <Link to="/contact" className="text-text hover:text-primary transition">
          Contact
        </Link>
        {/* Optional: Add this if you enable user submissions */}
        {/* <Link to="/community" className="text-text hover:text-primary transition">
          Community Recipes
        </Link> */}
      </div>
    </nav>
  );
}

export default Navbar;