
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../services/api';
// import '../styles/Login.css';
// const Login = () => {

//   const navigate = useNavigate();

//   const [isSignup, setIsSignup] = useState(false);

//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     mobile: '',
//     password: '',
//     role: 'staff'
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     setLoading(true);

//     try {

//       // =========================
//       // REGISTER
//       // =========================
//       if (isSignup) {

//         const response = await api.post('/user/register', {
//           name: formData.name,
//           email: formData.email,
//           mobile: formData.mobile,
//           password: formData.password,
//           role: formData.role
//         });

//         alert(
//           response.data.message ||
//           'Account created successfully'
//         );

//         setIsSignup(false);

//         setFormData({
//           name: '',
//           email: '',
//           mobile: '',
//           password: '',
//           role: 'staff'
//         });
//       }

//       // =========================
//       // LOGIN
//       // =========================
//       // else {

//       //   const response = await api.post('/user/login', {
//       //     email: formData.email,
//       //     password: formData.password
//       //   });

//       //   // SAVE TOKEN
//       //   localStorage.setItem(
//       //     'token',
//       //     response.data.token
//       //   );

//       //   alert(
//       //     response.data.message ||
//       //     'Login successful'
//       //   );

//       //   // IMPORTANT
//       //   window.location.href = '/dashboard';
//       // }
//       else {

//   const response = await api.post('/user/login', {
//     email: formData.email,
//     password: formData.password
//   });

//   // ✅ SAVE TOKEN
//   localStorage.setItem('token', response.data.token);

//   // ⭐ ADD THIS (IMPORTANT FIX)
//   localStorage.setItem('user', JSON.stringify(response.data.user));

//   alert(response.data.message || 'Login successful');

//   window.location.href = '/dashboard';
// }

//     } catch (error) {

//       console.log(error);

//       alert(
//         error.response?.data?.message ||
//         'Something went wrong'
//       );

//     } finally {

//       setLoading(false);
//     }
//   };

//   return (
//     <div className='login-page'>

//       {/* LEFT SECTION */}
//       <div className='login-left'>

//         <div className='overlay'></div>

//         <div className='left-content'>

//           <h1>
//             Inventory <span>Management</span>
//           </h1>

//           <p>
//             Smart inventory platform for managing
//             products, stock, staff and analytics.
//           </p>

//           <div className='stats-grid'>

//             <div className='stat-card'>
//               <h2>10K+</h2>
//               <span>Products</span>
//             </div>

//             <div className='stat-card'>
//               <h2>500+</h2>
//               <span>Employees</span>
//             </div>

//             <div className='stat-card'>
//               <h2>50+</h2>
//               <span>Warehouses</span>
//             </div>

//             <div className='stat-card'>
//               <h2>99%</h2>
//               <span>Tracking Accuracy</span>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* RIGHT SECTION */}
//       <div className='login-right'>

//         <div className='form-box'>

//           <div className='form-header'>

//             <h2>
//               {isSignup
//                 ? 'Create Account'
//                 : 'Welcome Back'}
//             </h2>

//             <p>
//               {isSignup
//                 ? 'Create your inventory account'
//                 : 'Login to continue'}
//             </p>

//           </div>

//           <form onSubmit={handleSubmit}>

//             {/* SIGNUP ONLY */}
//             {isSignup && (
//               <>
//                 <div className='input-group'>

//                   <label>Full Name</label>

//                   <input
//                     type='text'
//                     name='name'
//                     value={formData.name}
//                     onChange={handleChange}
//                     placeholder='Enter full name'
//                     required
//                   />
//                 </div>

//                 <div className='input-group'>

//                   <label>Mobile</label>

//                   <input
//                     type='text'
//                     name='mobile'
//                     value={formData.mobile}
//                     onChange={handleChange}
//                     placeholder='Enter mobile number'
//                     required
//                   />
//                 </div>
//               </>
//             )}

//             {/* EMAIL */}
//             <div className='input-group'>

//               <label>Email Address</label>

//               <input
//                 type='email'
//                 name='email'
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder='Enter email address'
//                 required
//               />
//             </div>

//             {/* PASSWORD */}
//             <div className='input-group'>

//               <label>Password</label>

//               <input
//                 type='password'
//                 name='password'
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder='Enter password'
//                 required
//               />
//             </div>

//             {/* ROLE */}
//             {/* {isSignup && (
//               <div className='input-group'>

//                 <label>Role</label>

//                 <select
//                   name='role'
//                   value={formData.role}
//                   onChange={handleChange}
//                 >
//                   <option value='staff'>
//                     Staff
//                   </option>

//                   <option value='manager'>
//                     Manager
//                   </option>

//                   <option value='admin'>
//                     Admin
//                   </option>

//                 </select>
//               </div>
//             )} */}


//             {/* BUTTON */}
//             <button
//               className='submit-btn'
//               disabled={loading}
//             >
//               {loading
//                 ? 'Please wait...'
//                 : isSignup
//                   ? 'Create Account'
//                   : 'Login'}
//             </button>

//           </form>

//           {/* SWITCH */}
//           <div className='bottom-text'>

//             {isSignup
//               ? 'Already registered?'
//               : 'New to Inventory System?'}

//             <button
//               className='switch-btn'
//               onClick={() =>
//                 setIsSignup(!isSignup)
//               }
//             >
//               {isSignup
//                 ? 'Login'
//                 : 'Create Account'}
//             </button>

//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FaEye, FaEyeSlash } from 'react-icons/fa';

import api from '../services/api';

import '../styles/Login.css';

const Login = () => {

  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    role: 'staff'
  });

  // ====================================
  // HANDLE CHANGE
  // ====================================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    // REMOVE ERROR WHEN USER TYPES
    setErrors({
      ...errors,
      [e.target.name]: ''
    });
  };

  // ====================================
  // VALIDATION
  // ====================================

  const validateForm = () => {

    let newErrors = {};

    // NAME VALIDATION
    if (isSignup) {

      if (!formData.name.trim()) {

        newErrors.name =
          'Name is required';

      } else if (
        !/^[A-Za-z]+(?: [A-Za-z]+)+$/.test(
          formData.name
        )
      ) {

        newErrors.name =
          'Enter full name eg deepa singh';
      }

      // MOBILE VALIDATION
      if (
        !/^[6-9]\d{9}$/.test(
          formData.mobile
        )
      ) {

        newErrors.mobile =
          'number must be 10 digits and start with 6-9';
      }
    }

    // EMAIL VALIDATION
    if (
      !/^\S+@\S+\.\S+$/.test(
        formData.email
      )
    ) {

      newErrors.email =
        'Invalid email';
    }

    // PASSWORD VALIDATION
    // /if (formData.password.length < 6) {

    //   newErrors.password =
    //     'Password must be at least 6 characters';
    // }
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

if (!passwordRegex.test(formData.password)) {

  newErrors.password =
    'Password must contain uppercase, lowercase, number and special character';
}
    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  // ====================================
  // SUBMIT
  // ====================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATE FIRST
    if (!validateForm()) return;

    setLoading(true);

    try {

      // =========================
      // REGISTER
      // =========================

      if (isSignup) {

        const response = await api.post(
          '/user/register',
          {
            name: formData.name,
            email: formData.email,
            mobile: formData.mobile,
            password: formData.password,
            role: formData.role
          }
        );

        alert(
          response.data.message ||
          'Account created successfully'
        );

        setIsSignup(false);

        setFormData({
          name: '',
          email: '',
          mobile: '',
          password: '',
          role: 'staff'
        });
      }

      // =========================
      // LOGIN
      // =========================

      else {

        const response = await api.post(
          '/user/login',
          {
            email: formData.email,
            password: formData.password
          }
          
        );
console.log("LOGIN RESPONSE:", response.data);
console.log("TOKEN FROM RESPONSE:", response.data.token);
        // SAVE TOKEN
        // localStorage.setItem(
        //   'token',
        //   response.data.token
        // );
        
const token = response.data.data.token;

console.log(" FINAL TOKEN:", token);

localStorage.setItem('token', token);
        // SAVE USER
        localStorage.setItem(
          'user',
          JSON.stringify(response.data.user)
        );

        alert(
          response.data.message ||
          'Login successful'
        );

        window.location.href =
          '/dashboard';
      }

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        'Something went wrong'
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className='login-page'>

      {/* LEFT SECTION */}
      <div className='login-left'>

        <div className='overlay'></div>

        <div className='left-content'>

          <h1>
            Inventory <span>Management</span>
          </h1>

          <p>
            Smart inventory platform for
            managing products, stock,
            staff and analytics.
          </p>

          <div className='stats-grid'>

            <div className='stat-card'>
              <h2>10K+</h2>
              <span>Products</span>
            </div>

            <div className='stat-card'>
              <h2>500+</h2>
              <span>Employees</span>
            </div>

            <div className='stat-card'>
              <h2>50+</h2>
              <span>Warehouses</span>
            </div>

            <div className='stat-card'>
              <h2>99%</h2>
              <span>Tracking Accuracy</span>
            </div>

          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className='login-right'>

        <div className='form-box'>

          <div className='form-header'>

            <h2>
              {isSignup
                ? 'Create Account'
                : 'Welcome Back'}
            </h2>

            <p>
              {isSignup
                ? 'Create your inventory account'
                : 'Login to continue'}
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* SIGNUP ONLY */}
            {isSignup && (
              <>

                {/* NAME */}
                <div className='input-group'>

                  <label>Full Name</label>

                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='Enter full name'
                    className={
                      errors.name
                        ? 'error-input'
                        : ''
                    }
                    required
                  />

                  {errors.name && (
                    <p className='error-text'>
                      {errors.name}
                    </p>
                  )}

                </div>

                {/* MOBILE */}
                <div className='input-group'>

                  <label>Mobile</label>

                  <input
                    type='text'
                    name='mobile'
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder='Enter mobile number'
                    className={
                      errors.mobile
                        ? 'error-input'
                        : ''
                    }
                    required
                  />

                  {errors.mobile && (
                    <p className='error-text'>
                      {errors.mobile}
                    </p>
                  )}

                </div>

              </>
            )}

            {/* EMAIL */}
            <div className='input-group'>

              <label>Email Address</label>

              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='Enter email address'
                className={
                  errors.email
                    ? 'error-input'
                    : ''
                }
                required
              />

              {errors.email && (
                <p className='error-text'>
                  {errors.email}
                </p>
              )}

            </div>

            {/* PASSWORD */}
            <div className='input-group'>

              <label>Password</label>

              <div className='password-box'>

                <input
                  type={
                    showPassword
                      ? 'text'
                      : 'password'
                  }
                  name='password'
                  value={formData.password}
                  onChange={handleChange}
                  placeholder='Enter password'
                  className={
                    errors.password
                      ? 'error-input'
                      : ''
                  }
                  required
                />

                <span
                  className='eye-icon'
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? <FaEyeSlash />
                    : <FaEye />}
                </span>

              </div>

              {errors.password && (
                <p className='error-text'>
                  {errors.password}
                </p>
              )}

            </div>

            {/* FORGOT PASSWORD */}
            {!isSignup && (
              <div className='forgot-wrap'>

                <button
                  type='button'
                  className='forgot-btn'
                  onClick={() =>
                    navigate(
                      '/forgot-password'
                    )
                  }
                >
                  Forgot Password?
                </button>

              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              className='submit-btn'
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : isSignup
                  ? 'Create Account'
                  : 'Login'}
            </button>

          </form>

          {/* SWITCH */}
          <div className='bottom-text'>

            {isSignup
              ? 'Already registered?'
              : 'New to Inventory System?'}

            <button
              className='switch-btn'
              onClick={() =>
                setIsSignup(!isSignup)
              }
            >
              {isSignup
                ? 'Login'
                : 'Create Account'}
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;