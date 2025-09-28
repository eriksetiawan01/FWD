import React from "react";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <>
      {/* Footer */}
      <footer className="py-3 my-4 bg-body-tertiary">
        <ul className="nav justify-content-center border-bottom pb-3 mb-3">
          <li className="nav-item">
            <NavLink to="/" className="nav-link px-2 text-body-secondary">
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/book" className="nav-link px-2 text-body-secondary">
              Book
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/team" className="nav-link px-2 text-body-secondary">
              Team
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className="nav-link px-2 text-body-secondary">
              Contact
            </NavLink>
          </li>
        </ul>
        <p className="text-center text-body-secondary">&copy; 2025 NF Academy</p>
      </footer>
    </>
  );
}

export default Footer;
