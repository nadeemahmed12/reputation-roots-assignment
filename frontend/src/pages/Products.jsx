import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const navigate = useNavigate();
  const API = "https://reputation-roots-assignment.onrender.com";


  // Decode token once
  const token = localStorage.getItem("token");
  const userId = token
    ? JSON.parse(atob(token.split(".")[1])).id
    : null;

  useEffect(() => {
    fetchProducts();
  }, [page, debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchProducts = async () => {
    const res = await axios.get(
      `${API}/products?search=${debouncedSearch}&page=${page}&limit=5`
    );
    setProducts(res.data.products || res.data);
  };

  const toggleFavorite = async (id) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");   // 🔥 Redirect if not logged in
      return;
    }

    try {
      await axios.post(
        `${API}/products/${id}/favorite`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchProducts();
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "auto",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        🛍 Micro Marketplace
      </h2>

      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          width: "70%",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={fetchProducts}
        style={{
          padding: "8px 15px",
          marginLeft: "10px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
        }}
      >
        Search
      </button>

      {products.map((p) => {
        const isFav = p.favorites?.includes(userId);

        return (
          <div
            key={p._id}
            style={{
              border: "1px solid #e0e0e0",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              transition: "0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.02)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h4
              style={{ cursor: "pointer", color: "blue" }}
              onClick={() =>
                navigate(`/products/${p._id}`)
              }
            >
              {p.title}
            </h4>

            <p>${p.price}</p>

            
            <button
              onClick={() => toggleFavorite(p._id)}
              className={`heart-btn ${
                isFav ? "active" : ""
              }`}
            >
              {isFav ? "❤️" : "🤍"}
            </button>
          </div>
        );
      })}

      <div
        style={{
          marginTop: "20px",
          textAlign: "center",
        }}
      >
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          style={{
            padding: "8px 15px",
            marginRight: "10px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#6c757d",
            color: "white",
          }}
        >
          Prev
        </button>

        <button
          onClick={() => setPage(page + 1)}
          style={{
            padding: "8px 15px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Products;
