import React from "react";
import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div className="min-h-screen bg-background text-muted font-sans">
      {/* 🟨 Shared Navbar */}
      <header className="w-full bg-white shadow-soft px-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary-dark">BiteBook</h1>
        <nav className="flex gap-8 text-muted font-medium">
          <Link to="/" className="hover:text-primary-dark transition">Home</Link>
          <Link to="/recipes" className="hover:text-primary-dark transition">Recipes</Link>
          <Link to="/signin" className="hover:text-primary-dark transition">Sign In</Link>
          <Link to="/signup" className="hover:text-primary-dark transition">Sign Up</Link>
        </nav>
      </header>

      {/* 🟨 Page Content */}
      <Outlet />
    </div>
  );
}

export default Layout;