import React from "react";
import Header from "../../components/shared/Header";
import Footer from "../../components/shared/Footer";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    price: 150000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/Buku_Atomic_Habits.jpg.jpg&width=200",
    rating: 4.5,
  },
  {
    id: 2,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 120000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/Psychology_Of_Money.jpg.jpg&width=200",
    rating: 4.8,
  },
  {
    id: 3,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    price: 140000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/9786024246945_Laut-Bercerita.jpg.jpg&width=200",
    rating: 4.7,
  },
  {
    id: 4,
    title: "Insecurity Is My Middle Name",
    author: "Alvi Syahrin",
    price: 180000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/Cover_Depan_Insecurity_Is_My_Middle_Name.jpg.jpg&width=200",
    rating: 4.9,
  },
  {
    id: 5,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    price: 135000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/42861019._SX318_.jpg.jpg&width=200",
    rating: 4.6,
  },
  {
    id: 6,
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    price: 160000,
    image: "https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg",
    rating: 4.7,
  },
  {
    id: 7,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    price: 200000,
    image: "https://images-na.ssl-images-amazon.com/images/I/713jIoMO3UL.jpg",
    rating: 4.8,
  },
  {
    id: 8,
    title: "Man’s Search for Meaning",
    author: "Viktor E. Frankl",
    price: 125000,
    image: "https://images-na.ssl-images-amazon.com/images/I/71sBtM3Yi5L.jpg",
    rating: 4.9,
  },
  {
    id: 9,
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    price: 175000,
    image: "https://images-na.ssl-images-amazon.com/images/I/71QKQ9mwV7L.jpg",
    rating: 4.5,
  },
  {
    id: 10,
    title: "Sepotong Hati yang Baru",
    author: "Tere Liye",
    price: 110000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/9786239554545.jpg.jpg&width=200",
    rating: 4.8,
  },
  {
    id: 11,
    title: "Python untuk Programmer Pemula",
    author: "Jubilee Enterprise",
    price: 190000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/cover_python_untuk_programmer_pemula.jpg&width=200",
    rating: 4.6,
  },
  {
    id: 12,
    title: "Loneliness Is My Bestfriend",
    author: "Alvi Syahrin",
    price: 130000,
    image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/COVER_19065_Loneliness_Is_My_Best_Friend.jpg.jpg&width=200",
    rating: 4.7,
  },
];

// Fungsi untuk format ke Rupiah
const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

function Book() {
  return (
    <>
      <Header />
      <div className="container py-5">
        <h1 className="text-center mb-5">Our Book Collection</h1>
        <p className="text-center mb-5">Temukan buku terbaik kami di sini! Pilih buku favoritmu dan mulailah petualangan membaca.</p>

        <div className="row g-4">
          {books.map((book) => (
            <div key={book.id} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm">
                <img
                  src={book.image}
                  className="card-img-top"
                  alt={book.title}
                  style={{
                    height: "280px",
                    objectFit: "contain",
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{book.title}</h5>
                  <p className="card-text text-muted">{book.author}</p>
                  <p className="card-text fw-bold">{formatRupiah(book.price)}</p>
                  <div className="mb-3">
                    <span>
                      <i class="fa-solid fa-star" style={{ color: "#FFD43B" }}></i> {book.rating}
                    </span>
                  </div>
                  <button className="btn btn-primary mt-auto">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Book;
