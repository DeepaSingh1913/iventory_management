import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import api from "../services/api";


function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    sku: "",
    barcode: "",
    category: "",
    price: "",
    quantity: "",
    reorderLevel: ""
  });

  // GET SINGLE PRODUCT
  const fetchProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE PRODUCT
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/products/${id}`, product);

      alert("Product Updated Successfully");

      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };


return (
  <div
    style={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg,#07132b,#0f172a)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "25px",
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "720px",
        background: "#f8fafc",
        borderRadius: "18px",
        padding: "30px",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.25)",
      }}
    >

      {/* TOP HEADER */}
      <div
        className="edit-top"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "28px",
        }}
      >

        <button
          className="edit-back-btn"
          onClick={() => navigate("/dashboard")}
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            border: "none",
            background: "#1677ff",
            color: "white",
            fontSize: "15px",
            cursor: "pointer",
          }}
        >
          <FaArrowLeft />
        </button>

        <h2
          className="edit-title"
          style={{
            margin: 0,
            fontSize: "32px",
            fontWeight: "700",
            color: "#000",
          }}
        >
          ✏️ Edit Product
        </h2>

      </div>

      <form
        onSubmit={handleUpdate}
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "18px",
        }}
      >

        <input
          name="productName"
          value={product.productName}
          onChange={handleChange}
          placeholder="Product Name"
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <input
          name="sku"
          value={product.sku}
          onChange={handleChange}
          placeholder="SKU"
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <input
          name="barcode"
          value={product.barcode}
          onChange={handleChange}
          placeholder="Barcode"
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <input
          name="category"
          value={product.category}
          onChange={handleChange}
          placeholder="Category"
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <input
          name="price"
          value={product.price}
          onChange={handleChange}
          type="number"
          placeholder="Price"
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <input
          name="quantity"
          value={product.quantity}
          onChange={handleChange}
          type="number"
          placeholder="Quantity"
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <input
          name="reorderLevel"
          value={product.reorderLevel}
          onChange={handleChange}
          type="number"
          placeholder="Reorder Level"
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            gridColumn: "span 2",
            background: "#1677ff",
            color: "white",
            border: "none",
            padding: "15px",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Update Product
        </button>

      </form>

    </div>
  </div>
);
}

export default EditProduct;