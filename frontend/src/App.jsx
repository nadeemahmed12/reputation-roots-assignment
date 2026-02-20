import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetail from "./pages/ProductDetail";

function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <div>
      {/* 🔹 Navbar */}
      <div
        style={{
          padding: "15px 30px",
          background: "white",
          borderBottom: "1px solid #ddd",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <Link to="/" style={{ marginRight: "15px" }}>
            🛍 Home
          </Link>
        </div>

        <div>
          {!token ? (
            <>
              <Link to="/login" style={{ marginRight: "15px" }}>
                Login
              </Link>

              <Link to="/register">Register</Link>
            </>
          ) : (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/login");
                window.location.reload(); // refresh navbar
              }}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#dc3545",
                color: "white",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>

      {/* 🔹 Routes */}
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}

export default App;
