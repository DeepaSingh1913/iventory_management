
import { useEffect, useState } from 'react';
import api from '../services/api';
import '../styles/AddProduct.css';
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function AddProduct() {

  const navigate = useNavigate();

  // PRODUCT STATE
  const [product, setProduct] = useState({
    productName: '',
    sku: '',
    barcode: '',
    category: '',
    price: '',
    quantity: '',
    reorderLevel: '',
    supplier: ''
  });

  // SUPPLIERS STATE
  const [suppliers, setSuppliers] = useState([]);

  // ERROR STATE
  const [errors, setErrors] = useState({});

  //  FETCH SUPPLIERS
  const fetchSuppliers = async () => {
    try {

      const res = await api.get('/suppliers');

      setSuppliers(res.data.data);

    } catch (err) {
      console.log(err);
    }
  };

  //  LOAD SUPPLIERS
  useEffect(() => {
    fetchSuppliers();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });

    // REMOVE ERROR ON TYPING
    setErrors({
      ...errors,
      [e.target.name]: ''
    });
  };

  // VALIDATION
const validateForm = () => {

  let newErrors = {};

  // PRODUCT NAME
  if (!product.productName.trim()) {

    newErrors.productName =
      'Product name is required';

  } else if (product.productName.trim().length < 3) {

    newErrors.productName =
      'Minimum 3 characters required';

  }

  // SKU
  if (!product.sku.trim()) {

    newErrors.sku =
      'SKU is required';

  } else if (product.sku.trim().length < 4) {

    newErrors.sku =
      'SKU must be at least 4 characters';

  }

  // CATEGORY
  if (!product.category.trim()) {

    newErrors.category =
      'Category is required';

  }

  // PRICE
  if (!product.price) {

    newErrors.price =
      'Price is required';

  } else if (Number(product.price) <= 0) {

    newErrors.price =
      'Price must be greater than 0';

  }

  // QUANTITY
  if (!product.quantity) {

    newErrors.quantity =
      'Quantity is required';

  } else if (Number(product.quantity) < 0) {

    newErrors.quantity =
      'Quantity cannot be negative';

  }

  // REORDER LEVEL
  if (!product.reorderLevel) {

    newErrors.reorderLevel =
      'Reorder level is required';

  } else if (
    Number(product.reorderLevel) < 1
  ) {

    newErrors.reorderLevel =
      'Minimum reorder level is 1';

  }

  // SUPPLIER
  if (!product.supplier) {

    newErrors.supplier =
      'Please select supplier';

  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

  // ADD PRODUCT
  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATION
    if (!validateForm()) return;

    try {

      await api.post(
        '/products/create-product',
        product
      );

      alert('Product Added Successfully');

      // RESET FORM
      setProduct({
        productName: '',
        sku: '',
        barcode: '',
        category: '',
        price: '',
        quantity: '',
        reorderLevel: '',
        supplier: ''
      });

      setErrors({});

    } catch (err) {

      console.log(err);

      alert('Failed to add product');
    }
  };

  return (
    <>

      {/*  BACK BUTTON */}
      <div className="back-icon-wrapper">

        <span
          onClick={() => navigate("/dashboard")}
          className="back-icon"
        >
          <FaArrowLeft />
        </span>

      </div>

      <div className="add-wrapper">

        <div className="add-card">

          <h2 className="add-title">
            📦 Add Product
          </h2>

          <form
            className="add-form"
            onSubmit={handleSubmit}
          >

            {/* PRODUCT NAME */}
            <div>

              <input
                className={`add-input full ${
                  errors.productName
                    ? 'error-input'
                    : ''
                }`}
                name="productName"
                placeholder="Product Name"
                value={product.productName}
                onChange={handleChange}
              />

              {errors.productName && (
                <p className="error-text">
                  {errors.productName}
                </p>
              )}

            </div>

            {/* SKU */}
            <div>

              <input
                className={`add-input ${
                  errors.sku
                    ? 'error-input'
                    : ''
                }`}
                name="sku"
                placeholder="SKU"
                value={product.sku}
                onChange={handleChange}
              />

              {errors.sku && (
                <p className="error-text">
                  {errors.sku}
                </p>
              )}

            </div>

            {/* BARCODE */}
            <input
              className="add-input"
              name="barcode"
              placeholder="Barcode"
              value={product.barcode}
              onChange={handleChange}
            />

            {/* CATEGORY */}
            <div>

              <input
                className={`add-input full ${
                  errors.category
                    ? 'error-input'
                    : ''
                }`}
                name="category"
                placeholder="Category"
                value={product.category}
                onChange={handleChange}
              />

              {errors.category && (
                <p className="error-text">
                  {errors.category}
                </p>
              )}

            </div>

            {/* PRICE */}
            <div>

              <input
                className={`add-input ${
                  errors.price
                    ? 'error-input'
                    : ''
                }`}
                name="price"
                type="number"
                placeholder="Price"
                value={product.price}
                onChange={handleChange}
              />

              {errors.price && (
                <p className="error-text">
                  {errors.price}
                </p>
              )}

            </div>

            {/* QUANTITY */}
            <div>

              <input
                className={`add-input ${
                  errors.quantity
                    ? 'error-input'
                    : ''
                }`}
                name="quantity"
                type="number"
                placeholder="Quantity"
                value={product.quantity}
                onChange={handleChange}
              />

              {errors.quantity && (
                <p className="error-text">
                  {errors.quantity}
                </p>
              )}

            </div>

            {/* REORDER LEVEL */}
            <div>

              <input
                className={`add-input full ${
                  errors.reorderLevel
                    ? 'error-input'
                    : ''
                }`}
                name="reorderLevel"
                type="number"
                placeholder="Reorder Level"
                value={product.reorderLevel}
                onChange={handleChange}
              />

              {errors.reorderLevel && (
                <p className="error-text">
                  {errors.reorderLevel}
                </p>
              )}

            </div>

          
            <div>

              <select
                className={`add-input full ${
                  errors.supplier
                    ? 'error-input'
                    : ''
                }`}
                name="supplier"
                value={product.supplier}
                onChange={handleChange}
              >

                <option value="">
                  Select Supplier
                </option>

                {suppliers.map((s) => (
                  <option
                    key={s._id}
                    value={s._id}
                  >
                    {s.supplierName}
                  </option>
                ))}

              </select>

              {errors.supplier && (
                <p className="error-text">
                  {errors.supplier}
                </p>
              )}

            </div>

            {/* SUBMIT BUTTON */}
            <button
              className="add-button"
              type="submit"
            >
              ➕ Add Product
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default AddProduct;