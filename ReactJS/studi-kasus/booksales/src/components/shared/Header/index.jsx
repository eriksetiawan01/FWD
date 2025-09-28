import React from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <>
      <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
        <div className="col-md-3 mb-2 mb-md-0">
          <NavLink to="/" className="d-inline-flex align-items-center link-body-emphasis text-decoration-none ms-5">
            <i className="fa-solid fa-book fa-2xl" style={{ color: "#74C0FC" }}></i>
            <span className="ms-2 fs-4">BookStore</span>
          </NavLink>
        </div>
        <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link px-2 text-primary fw-bold" : "nav-link px-2")} end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/books" className={({ isActive }) => (isActive ? "nav-link px-2 text-primary fw-bold" : "nav-link px-2")}>
              Book
            </NavLink>
          </li>
          <li>
            <NavLink to="/team" className={({ isActive }) => (isActive ? "nav-link px-2 text-primary fw-bold" : "nav-link px-2")}>
              Team
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link px-2 text-primary fw-bold" : "nav-link px-2")}>
              Contact
            </NavLink>
          </li>
        </ul>
        <div className="col-md-3 text-end me-5">
          <Link to="/login">
            <button type="button" className="btn btn-outline-primary me-2">
              Login
            </button>
          </Link>
          <Link to="/register">
            <button type="button" className="btn btn-primary">
              Register
            </button>
          </Link>
        </div>
      </header>
    </>
  );
}

export default Header;
