import { useEffect, useState } from 'react';
import api from '../services/api';
import '../styles/AddProduct.css';

import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

function AddSale() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [sale, setSale] = useState({
    product: '',
    quantitySold: '',
    sellingPrice: '',
    customerName: ''
  });

  // ERROR STATE
  const [errors, setErrors] = useState({});

  // FETCH PRODUCTS
  const fetchProducts = async () => {

    try {

      const res = await api.get('/products');

      setProducts(res.data.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {

    setSale({
      ...sale,
      [e.target.name]: e.target.value
    });

    // REMOVE ERROR WHILE TYPING
    setErrors({
      ...errors,
      [e.target.name]: ''
    });
  };

  // VALIDATION
  const validateForm = () => {

    let newErrors = {};

    // PRODUCT
    if (!sale.product) {

      newErrors.product =
        'Please select product';
    }

    // QUANTITY
    if (!sale.quantitySold) {

      newErrors.quantitySold =
        'Quantity is required';

    } else if (
      sale.quantitySold <= 0
    ) {

      newErrors.quantitySold =
        'Quantity must be greater than 0';
    }

    // SELLING PRICE
    if (!sale.sellingPrice) {

      newErrors.sellingPrice =
        'Selling price is required';

    } else if (
      sale.sellingPrice <= 0
    ) {

      newErrors.sellingPrice =
        'Price must be greater than 0';
    }

    // CUSTOMER NAME
    if (!sale.customerName.trim()) {

      newErrors.customerName =
        'Customer name is required';

    } else if (
      !/^[A-Za-z ]+$/.test(
        sale.customerName
      )
    ) {

      newErrors.customerName =
        'Only alphabets allowed';

    } else if (
      sale.customerName.trim().length < 3
    ) {

      newErrors.customerName =
        'Minimum 3 characters required';
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  // SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATE
    if (!validateForm()) return;

    try {

      await api.post('/sales', sale);

      alert('Sale added successfully');

      // RESET
      setSale({
        product: '',
        quantitySold: '',
        sellingPrice: '',
        customerName: ''
      });

      setErrors({});

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        'Failed to create sale'
      );
    }
  };

  return (
    <>

      {/* BACK BUTTON */}
      <div className="back-icon-wrapper">

        <span
          onClick={() => navigate('/dashboard')}
          className="back-icon"
        >
          <FaArrowLeft />
        </span>

      </div>

      <div className="add-wrapper">

        <div className="add-card">

          <h2 className="add-title">
            🛒 Create Sale
          </h2>

          <form
            className="add-form"
            onSubmit={handleSubmit}
          >

            {/* PRODUCT */}
            <div className="full">

              <select
                className={`add-input full ${
                  errors.product
                    ? 'error-input'
                    : ''
                }`}
                name="product"
                value={sale.product}
                onChange={handleChange}
              >

                <option value="">
                  Select Product
                </option>

                {products.map((p) => (
                  <option
                    key={p._id}
                    value={p._id}
                  >
                    {p.productName}
                  </option>
                ))}

              </select>

              {errors.product && (
                <p className="error-text">
                  {errors.product}
                </p>
              )}

            </div>

            {/* QUANTITY */}
            <div>

              <input
                className={`add-input ${
                  errors.quantitySold
                    ? 'error-input'
                    : ''
                }`}
                type="number"
                name="quantitySold"
                placeholder="Quantity Sold"
                value={sale.quantitySold}
                onChange={handleChange}
              />

              {errors.quantitySold && (
                <p className="error-text">
                  {errors.quantitySold}
                </p>
              )}

            </div>

            {/* PRICE */}
            <div>

              <input
                className={`add-input ${
                  errors.sellingPrice
                    ? 'error-input'
                    : ''
                }`}
                type="number"
                name="sellingPrice"
                placeholder="Selling Price"
                value={sale.sellingPrice}
                onChange={handleChange}
              />

              {errors.sellingPrice && (
                <p className="error-text">
                  {errors.sellingPrice}
                </p>
              )}

            </div>

            {/* CUSTOMER NAME */}
            <div className="full">

              <input
                className={`add-input full ${
                  errors.customerName
                    ? 'error-input'
                    : ''
                }`}
                name="customerName"
                placeholder="Customer Name"
                value={sale.customerName}
                onChange={handleChange}
              />

              {errors.customerName && (
                <p className="error-text">
                  {errors.customerName}
                </p>
              )}

            </div>

            {/* BUTTON */}
            <button
              className="add-button"
              type="submit"
            >
              Complete Sale
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default AddSale;