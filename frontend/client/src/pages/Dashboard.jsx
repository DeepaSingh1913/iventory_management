
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import "../styles/Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // 📦 FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data.data);
    } catch (err) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // DELETE
  const deleteProduct = async (id, name) => {
    const confirmDelete = window.confirm(`Delete "${name}"?`);
    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${id}`);
      toast.success("Deleted successfully");
      fetchProducts();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  // SEARCH + FILTER LOGIC
  const filteredProducts = products
    .filter((p) =>
      p.productName?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      category === "all" ? true : p.category === category
    );

  // SUMMARY CARDS
  const total = products.length;
  const lowStock = products.filter(p => p.quantity <= p.reorderLevel).length;
  const outOfStock = products.filter(p => p.quantity === 0).length;

  return (
    <div className="dash-container">

      {/* HEADER */}
      {/* <div className="dash-header">
        <h2>📦 Inventory Dashboard</h2>

        <button
          className="add-btn"
          onClick={() => navigate("/add-product")}
        >
          + Add Product
        </button>
      </div> */}
      <div className="dash-header">

  <h2>📦 Inventory Dashboard</h2>

  <div className="header-buttons">

    {/*  ADD PRODUCT */}
    <button
      className="add-btn"
      onClick={() => navigate("/add-product")}
    >
      + Add Product
    </button>

    {/* ADD SUPPLIER */}
    <button
      className="supplier-btn"
      onClick={() => navigate("/add-supplier")}
    >
      + Add Supplier
    </button>

<button
  className="sale-btn"
  onClick={() => navigate("/add-sale")}
>
  + Add Sale
</button>
<button
  className="purchase-btn"
  onClick={() => navigate("/add-purchase")}
>
  + Add Purchase
</button>
<button
  className="history-btn"
  onClick={() => navigate("/sales")}
>
  Sales History
</button>

<button
  className="history-btn"
  onClick={() => navigate("/purchase-history")}
>
  Purchase History
</button>
<button
  className="user-btn"
  onClick={() => navigate("/admin-users")}
>
  Users
</button>
    {/* LOGOUT */}
    <button
      className="logout-btn"
      onClick={() => {
        localStorage.removeItem("token");
        navigate("/login");
      }}
    >
      Logout
    </button>

  </div>

</div>

      {/*  SUMMARY CARDS */}
      <div className="cards">
        <div className="card">Total Products: {total}</div>
        <div className="card">Low Stock: {lowStock}</div>
        <div className="card">Out of Stock: {outOfStock}</div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="filters">

        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="filter-box"
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="grocery">Grocery</option>
        </select>

      </div>

      {/* LOADING STATE */}
      {loading && <p>Loading products...</p>}

      {/*  EMPTY STATE */}
      {!loading && filteredProducts.length === 0 && (
        <p>No products found</p>
      )}

      {/*  TABLE */}
      {!loading && filteredProducts.length > 0 && (
        <div className="table-wrapper">

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((p) => {

                const lowStock = p.quantity <= p.reorderLevel;

                return (
                  <tr key={p._id}>

                    <td>{p.productName}</td>
                    <td>{p.sku}</td>
                    <td>{p.category}</td>
                    <td>₹{p.price}</td>
                    <td>{p.quantity}</td>

                    <td>
                      {lowStock ? (
                        <span className="low">Low Stock</span>
                      ) : (
                        <span className="ok">In Stock</span>
                      )}
                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => navigate(`/edit-product/${p._id}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="del-btn"
                        onClick={() => deleteProduct(p._id, p.productName)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default Dashboard;