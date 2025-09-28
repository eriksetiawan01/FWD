function ProductList() {

    const bestSellers = [
    {
      id: 1,
      title: "Atomic Habits",
      desc: "Perubahan kecil yang memberikan hasil luar biasa.",
      img: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/Buku_Atomic_Habits.jpg.jpg&width=300",
    },
    {
      id: 2,
      title: "The Psychology of Money",
      desc: "Belajar memahami hubungan kita dengan uang.",
      img: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/Psychology_Of_Money.jpg.jpg&width=300",
    },
    {
      id: 3,
      title: "Laut Bercerita",
      desc: "Kisah penuh makna tentang kehilangan dan cinta.",
      img: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/9786024246945_Laut-Bercerita.jpg.jpg&width=300",
    },
    {
      id: 4,
      title: "Insecurity Is My Middle Name",
      desc: "Panduan untuk menerima diri dan melawan insecure.",
      img: "https://library.nurulfikri.ac.id/lib/minigalnano/createthumb.php?filename=../../images/docs/Cover_Depan_Insecurity_Is_My_Middle_Name.jpg.jpg&width=300",
    },
  ];
  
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
            {bestSellers.map((book) => (
              <div className="col" key={book.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={book.img}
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
                    <p className="card-text text-muted">{book.desc}</p>
                    <div className="mt-auto">
                      <button className="btn btn-sm btn-outline-primary me-2">View</button>
                      <button className="btn btn-sm btn-primary">Buy</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductList;
