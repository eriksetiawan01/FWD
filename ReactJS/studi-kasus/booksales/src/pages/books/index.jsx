import React, { useState } from "react";
import Header from "../../components/shared/Header";
import Footer from "../../components/shared/Footer";
import books from "../../Utils/books";

// Fungsi untuk format ke Rupiah
const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

function Book() {
  const [bookList, setBooks] = useState(books);
  const handleClick = () => {
    const newProduk = {
      id: bookList.length + 1,
      title: "Seni Bermimpi",
      author: "Angga Pebria",
      year: 2025,
      price: 150000,
      image: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/SeniBermimpi-600x916.jpg.jpg&width=200",
      desc: "Buku motivasi yang mengajarkan cara mewujudkan mimpi dengan langkah-langkah nyata.",
      rating: 4.7,
    };

    setBooks((prevList) => [...prevList, newProduk]);
    alert("New book added successfully!");
  };

  return (
    <>
      <Header />
      <div className="container py-5">
        <h1 className="text-center mb-5">Our Book Collection</h1>
        <p className="text-center mb-5">Temukan buku terbaik kami di sini! Pilih buku favoritmu dan mulailah petualangan membaca.</p>

        <div className="row g-4">
          {bookList.map((book) => (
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
                  <div className="d-flex justify-content-between text-muted mb-2">
                    <p>
                      <strong>{book.author}</strong>
                    </p>
                    <p>{book.year}</p>
                  </div>
                  <p className="card-text text-secondary">{book.desc}</p>
                  <p className="card-text fw-bold">{formatRupiah(book.price)}</p>
                  <div className="mb-3">
                    <span>
                      <i class="fa-solid fa-star" style={{ color: "#FFD43B" }}></i> {book.rating}
                    </span>
                  </div>
                  <div className="mt-auto">
                    <button className="btn btn-md btn-outline-primary px-4 me-2">View</button>
                    <button className="btn btn-md btn-primary px-2">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="d-flex justify-content-center my-4">
        <button onClick={handleClick} className="btn btn-primary">
          Tambah Buku Baru
        </button>
      </div>
      <Footer />
    </>
  );
}

export default Book;
