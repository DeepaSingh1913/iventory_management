import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import api from "../services/api";

function PurchaseHistory() {

  const navigate = useNavigate();

  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH PURCHASE HISTORY
  const fetchPurchases = async () => {
    try {
      setLoading(true);

      const res = await api.get("/purchases");

      setPurchases(res.data.data || res.data);
      setError("");
    } catch (err) {
      console.log(err);
      setError("Failed to load purchase history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  return (
    <div
      className="add-wrapper"
      style={{
        minHeight: "100vh",
        padding: "30px",
      }}
    >

      <div
        className="add-card"
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "auto",
          minHeight: "700px",
          padding: "30px",
          borderRadius: "16px",
        }}
      >

        {/* HEADER */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "25px",
          }}
        >

          <button
            onClick={() =>
              navigate("/dashboard")
            }
            style={{
              background: "transparent",
              border: "none",
              color: "#000",
              fontSize: "24px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FaArrowLeft />
          </button>

          <h2 className="add-title">
            📜 Purchase History
          </h2>

        </div>

        {/* LOADING */}
        {loading && (
          <p>Loading purchases...</p>
        )}

        {/* ERROR */}
        {error && (
          <p style={{ color: "red" }}>
            {error}
          </p>
        )}

        {/* TABLE */}
        {!loading && !error && (
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Supplier</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {purchases.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      style={{
                        textAlign: "center",
                      }}
                    >
                      No purchases found
                    </td>
                  </tr>
                ) : (
                  purchases.map((p) => (
                    <tr key={p._id}>
                      <td>
                        {p.product?.productName ||
                          p.product?.name ||
                          "N/A"}
                      </td>

                      <td>
                        {p.supplier?.supplierName ||
                          "N/A"}
                      </td>

                      <td>
                        {
                          p.quantityPurchased
                        }
                      </td>

                      <td>
                        ₹
                        {p.purchasePrice}
                      </td>

                      <td>
                        ₹
                        {p.quantityPurchased *
                          p.purchasePrice}
                      </td>

                      <td>
                        {new Date(
                          p.createdAt
                        ).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default PurchaseHistory;