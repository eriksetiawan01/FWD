import React from "react";
import Header from "../../components/shared/Header";
import Footer from "../../components/shared/Footer";

const teamMembers = [
  {
    id: 1,
    name: "Erik Setiawan",
    role: "Frontend Developer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Budi",
    role: "Backend Developer",
    image: "https://randomuser.me/api/portraits/men/44.jpg",
  },
  {
    id: 3,
    name: "Asep",
    role: "UI/UX Designer",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
];

function Team() {
  return (
    <>
    <Header />
      <div className="container py-5">
        <h1 className="text-center mb-4">Meet Our Team</h1>
        <p className="text-center text-muted mb-5">Tim hebat di balik kesuksesan kami. Kolaborasi, kreativitas, dan dedikasi adalah kunci utama kami.</p>

        <div className="row g-4">
          {teamMembers.map((member) => (
            <div key={member.id} className="col-md-4">
              <div className="card h-100 text-center shadow-sm border-0 p-4 team-card">
                <img src={member.image} alt={member.name} className="rounded-circle mx-auto mb-3" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
                <h5 className="fw-bold">{member.name}</h5>
                <p className="text-muted">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Team;
