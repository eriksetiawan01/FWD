import React, { useState } from "react";
import books from "../../../Utils/books";

// Fungsi untuk format ke Rupiah
const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

function ProductList() {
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
      {/* Best Seller */}
      <section className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light">Best Seller</h1>
            <p className="lead text-body-secondary">Koleksi buku terbaik kami. Temukan inspirasi dan pengetahuan.</p>
          </div>
        </div>
      </section>

      {/* Book Cards */}
      <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
            {bookList.map((book) => (
              <div className="col" key={book.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="card-img-top"
                    style={{
                      height: "300px",
                      objectFit: "contain",
                      backgroundColor: "#f8f9fa",
                      padding: "10px",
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
      </div>
      <div className="d-flex justify-content-center my-4">
        <button onClick={handleClick} className="btn btn-primary">
          Tambah Buku Baru
        </button>
      </div>
    </>
  );
}

export default ProductList;
