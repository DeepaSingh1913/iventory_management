import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/SalesHistory.css";
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";

function SalesHistory() {
  const navigate = useNavigate();

  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // FETCH SALES
  const fetchSales = async () => {

    try {

      const res = await api.get("/sales");

      setSales(res.data.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  // SEARCH FILTER
  const filteredSales = sales.filter((sale) =>
    sale.product?.productName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // TOTAL REVENUE
  const totalRevenue = filteredSales.reduce(
    (acc, item) => acc + item.totalAmount,
    0
  );
  const downloadInvoice = async (saleId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/invoice/${saleId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to download invoice");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `invoice-${saleId}.pdf`;
      document.body.appendChild(a);
      a.click();

      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.log(err);
      alert("Invoice download failed");
    }
  };

  return (
    <div className="sales-container">

      {/* HEADER */}
      <div className="sales-header">
        <button
          className="sales-header-back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <FaArrowLeft />
        </button>

        <h2>🛒 Sales History</h2>

        <input
          type="text"
          placeholder="Search product..."
          className="search-box"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* SUMMARY */}
      <div className="summary-card">

        <h3>
          Total Revenue: ₹{totalRevenue}
        </h3>

      </div>

      {/* LOADING */}
      {loading && (
        <p>Loading sales...</p>
      )}

      {/* EMPTY */}
      {!loading &&
        filteredSales.length === 0 && (
          <p>No sales found</p>
        )}

      {/* TABLE */}
      {!loading &&
        filteredSales.length > 0 && (

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Product</th>
                  <th>Customer</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th>Sold By</th>
                  <th>Date</th>
                  <th>Invoice</th>
                </tr>
              </thead>

              <tbody>

                {filteredSales.map((sale) => (

                  <tr key={sale._id}>

                    <td>
                      {sale.product?.productName}
                    </td>

                    <td>
                      {sale.customerName}
                    </td>

                    <td>
                      {sale.quantitySold}
                    </td>

                    <td>
                      ₹{sale.sellingPrice}
                    </td>

                    <td>
                      ₹{sale.totalAmount}
                    </td>

                    <td>
                      {sale.soldBy?.name}
                    </td>

                    <td>
                      {new Date(
                        sale.createdAt
                      ).toLocaleDateString()}
                    </td>
                    <td>
                      <button
                        onClick={() => downloadInvoice(sale._id)}
                        className="invoice-btn"
                      >
                        🧾 Invoice
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

    </div>
  );
}

export default SalesHistory;