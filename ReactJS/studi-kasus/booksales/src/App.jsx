import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Book from "./pages/Book";
import Team from "./pages/Team";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      {/* Navbar */}
      <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 ms-5 mx-5 border-bottom">
        <div className="col-md-3 mb-2 mb-md-0">
          <NavLink to="/" className="d-inline-flex align-items-center link-body-emphasis text-decoration-none">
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
            <NavLink to="/book" className={({ isActive }) => (isActive ? "nav-link px-2 text-primary fw-bold" : "nav-link px-2")}>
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
        <div className="col-md-3 text-end">
          <button type="button" className="btn btn-outline-primary me-2">
            Login
          </button>
          <button type="button" className="btn btn-primary">
            Register
          </button>
        </div>
      </header>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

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
    </Router>
  );
}

export default App;
