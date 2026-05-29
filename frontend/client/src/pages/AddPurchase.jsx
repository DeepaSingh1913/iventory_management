import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

function AddPurchase() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const [purchase, setPurchase] = useState({
    product: '',
    supplier: '',
    quantityPurchased: '',
    purchasePrice: ''
  });

  // ❌ ERROR STATE
  const [errors, setErrors] = useState({});

  // FETCH PRODUCTS
  const fetchProducts = async () => {

    try {

      const res =
        await api.get('/products');

      setProducts(res.data.data);

    } catch (error) {

      console.log(error);
    }
  };

  // FETCH SUPPLIERS
  const fetchSuppliers = async () => {

    try {

      const res =
        await api.get('/suppliers');

      setSuppliers(res.data.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchProducts();
    fetchSuppliers();

  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {

    setPurchase({
      ...purchase,
      [e.target.name]: e.target.value
    });

    // REMOVE ERROR
    setErrors({
      ...errors,
      [e.target.name]: ''
    });
  };

  // ✅ VALIDATION
  const validateForm = () => {

    let newErrors = {};

    // PRODUCT
    if (!purchase.product) {

      newErrors.product =
        'Please select product';
    }

    // SUPPLIER
    if (!purchase.supplier) {

      newErrors.supplier =
        'Please select supplier';
    }

    // QUANTITY
    if (!purchase.quantityPurchased) {

      newErrors.quantityPurchased =
        'Quantity is required';

    } else if (
      purchase.quantityPurchased <= 0
    ) {

      newErrors.quantityPurchased =
        'Quantity must be greater than 0';
    }

    // PRICE
    if (!purchase.purchasePrice) {

      newErrors.purchasePrice =
        'Purchase price is required';

    } else if (
      purchase.purchasePrice <= 0
    ) {

      newErrors.purchasePrice =
        'Price must be greater than 0';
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

      await api.post(
        '/purchases',
        purchase
      );

      alert('Purchase added successfully');

      // RESET
      setPurchase({
        product: '',
        supplier: '',
        quantityPurchased: '',
        purchasePrice: ''
      });

      setErrors({});

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        'Failed to add purchase'
      );
    }
  };

  return (
    <>

      {/* 🔙 BACK BUTTON */}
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
            📦 Add Purchase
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
                value={purchase.product}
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

            {/* SUPPLIER */}
            <div className="full">

              <select
                className={`add-input full ${
                  errors.supplier
                    ? 'error-input'
                    : ''
                }`}
                name="supplier"
                value={purchase.supplier}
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

            {/* QUANTITY */}
            <div>

              <input
                className={`add-input ${
                  errors.quantityPurchased
                    ? 'error-input'
                    : ''
                }`}
                type="number"
                name="quantityPurchased"
                placeholder="Quantity Purchased"
                value={purchase.quantityPurchased}
                onChange={handleChange}
              />

              {errors.quantityPurchased && (
                <p className="error-text">
                  {errors.quantityPurchased}
                </p>
              )}

            </div>

            {/* PRICE */}
            <div>

              <input
                className={`add-input ${
                  errors.purchasePrice
                    ? 'error-input'
                    : ''
                }`}
                type="number"
                name="purchasePrice"
                placeholder="Purchase Price"
                value={purchase.purchasePrice}
                onChange={handleChange}
              />

              {errors.purchasePrice && (
                <p className="error-text">
                  {errors.purchasePrice}
                </p>
              )}

            </div>

            {/* BUTTON */}
            <button
              className="add-button"
              type="submit"
            >
              Add Purchase
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default AddPurchase;