import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  return (
  <div style={{ minHeight: "100vh", backgroundColor: "#fff5f7" }}>

    {/* 🌸 PINK NAVBAR */}
    <nav
      className="navbar px-4"
      style={{ backgroundColor: "#ffafcc" }}
    >
      <span className="navbar-brand fw-bold text-white">
        Admin Product Dashboard 🌸
      </span>

      <div className="ms-auto">
        <button
          className="btn fw-semibold"
          style={{
            backgroundColor: "#ffffff",
            color: "#d63384",
            borderRadius: "20px"
          }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>

    {/* 🌸 PRODUCTS SECTION */}
    <div className="container mt-5">

      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div
              className="card h-100 shadow border-0"
              style={{
                borderRadius: "20px",
                backgroundColor: "#ffe5ec",
                transition: "transform 0.2s"
              }}
            >
              <img
                src={product.image}
                className="card-img-top p-3"
                style={{ height: "200px", objectFit: "contain" }}
              />
              <div className="card-body text-center">
                <h6 className="fw-semibold" style={{ color: "#d63384" }}>
                  {product.title}
                </h6>
                <p className="fw-bold" style={{ color: "#c9184a" }}>
                  ₹ {product.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
);
}

export default AdminDashboard;