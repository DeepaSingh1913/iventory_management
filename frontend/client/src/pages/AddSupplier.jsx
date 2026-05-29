import { useState } from 'react';
import api from '../services/api';
import "../styles/Supplier.css";
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";

function AddSupplier() {
  const navigate = useNavigate();

  const [supplier, setSupplier] = useState({
    supplierName: '',
    companyName: '',
    phone: '',
    email: '',
    address: ''
  });

  //  ERROR STATE
  const [errors, setErrors] = useState({});

  // HANDLE CHANGE
  const handleChange = (e) => {

    setSupplier({
      ...supplier,
      [e.target.name]: e.target.value
    });

    // REMOVE ERROR WHILE TYPING
    setErrors({
      ...errors,
      [e.target.name]: ''
    });
  };

  //  VALIDATION
  const validateForm = () => {

    let newErrors = {};

    // SUPPLIER NAME
if (!supplier.supplierName.trim()) {

  newErrors.supplierName =
    'Supplier name is required';

}
else if (
  !/^[A-Za-z ]+$/.test(
    supplier.supplierName
  )
) {

  newErrors.supplierName =
    'Only alphabets allowed';

}
else if (
  supplier.supplierName.trim().length < 3
) {

  newErrors.supplierName =
    'Minimum 3 characters required';
}

    // COMPANY NAME
   // COMPANY NAME
if (!supplier.companyName.trim()) {

  newErrors.companyName =
    'Company name is required';

}
else if (
  supplier.companyName.trim().length < 2
) {

  newErrors.companyName =
    'Company name too short';
}
    // PHONE
    if (!supplier.phone.trim()) {

      newErrors.phone =
        'Phone number is required';

    } else if (
      !/^[6-9]\d{9}$/.test(supplier.phone)
    ) {

      newErrors.phone =
        'number should be 6-9 and 10 digits long';
    }

    // EMAIL
    if (!supplier.email.trim()) {

      newErrors.email =
        'Email is required';

    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        supplier.email
      )
    ) {

      newErrors.email =
        'Enter valid email address';
    }

    // ADDRESS
    if (!supplier.address.trim()) {

      newErrors.address =
        'Address is required';

    } else if (
      supplier.address.trim().length < 5
    ) {

      newErrors.address =
        'Address too short';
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

      await api.post('/suppliers', supplier);

      alert('Supplier Added Successfully');

      // RESET
      setSupplier({
        supplierName: '',
        companyName: '',
        phone: '',
        email: '',
        address: ''
      });

      setErrors({});

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        'Failed to add supplier'
      );
    }
  };

  return (
    <div className="add-wrapper">

      <div className="add-card">
 <button
    className="add-card-back-btn"
    onClick={() => navigate("/dashboard")}
  >
    <FaArrowLeft />
  </button>


        <h2 className="add-title">
          🚚 Add Supplier
        </h2>

        <form
          className="add-form"
          onSubmit={handleSubmit}
        >

          {/* SUPPLIER NAME */}
          <div>

            <input
              className={`add-input ${
                errors.supplierName
                  ? 'error-input'
                  : ''
              }`}
              name="supplierName"
              placeholder="Supplier Name"
              value={supplier.supplierName}
              onChange={handleChange}
            />

            {errors.supplierName && (
              <p className="error-text">
                {errors.supplierName}
              </p>
            )}

          </div>

          {/* COMPANY NAME */}
          <div>

            <input
              className={`add-input ${
                errors.companyName
                  ? 'error-input'
                  : ''
              }`}
              name="companyName"
              placeholder="Company Name"
              value={supplier.companyName}
              onChange={handleChange}
            />

            {errors.companyName && (
              <p className="error-text">
                {errors.companyName}
              </p>
            )}

          </div>

          {/* PHONE */}
          <div>

            <input
              className={`add-input ${
                errors.phone
                  ? 'error-input'
                  : ''
              }`}
              name="phone"
              placeholder="Phone Number"
              value={supplier.phone}
              onChange={handleChange}
            />

            {errors.phone && (
              <p className="error-text">
                {errors.phone}
              </p>
            )}

          </div>

          {/* EMAIL */}
          <div>

            <input
              className={`add-input ${
                errors.email
                  ? 'error-input'
                  : ''
              }`}
              name="email"
              placeholder="Email"
              value={supplier.email}
              onChange={handleChange}
            />

            {errors.email && (
              <p className="error-text">
                {errors.email}
              </p>
            )}

          </div>

          {/* ADDRESS */}
          <div className="full">

            <textarea
              className={`add-input full ${
                errors.address
                  ? 'error-input'
                  : ''
              }`}
              name="address"
              placeholder="Address"
              value={supplier.address}
              onChange={handleChange}
            />

            {errors.address && (
              <p className="error-text">
                {errors.address}
              </p>
            )}

          </div>

          {/* BUTTON */}
          <button
            className="add-button"
            type="submit"
          >
            ➕ Add Supplier
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddSupplier;