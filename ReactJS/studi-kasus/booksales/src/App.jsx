import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, BrowserRouter } from "react-router-dom";
import Home from "./pages";
import Book from "./pages/books";
import Team from "./pages/team";
import Contact from "./pages/contact";
import Header from "./components/shared/Header";
import Hero from "./components/shared/Hero";
import Footer from "./components/shared/Footer";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

function App() {
  return (
    <BrowserRouter>
      
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Book />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
