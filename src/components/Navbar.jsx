import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="text-center p-5 bg-blue-900 text-2xl font-semibold flex justify-between items-center shadow-lg shadow-black/50 text-white rounded-lg">
        <h2>Media Search</h2>
        <div className="flex gap-5">
          <Link to="/">Home</Link>
          <Link to="/collection">Collection</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
