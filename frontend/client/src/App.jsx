import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import  EditProduct from './pages/EditProduct';
import ProtectedRoute from './components/ProtectedRoute';
import AddSupplier from './pages/AddSupplier';
import AddSale from './pages/AddSale';
import AddPurchase from './pages/AddPurchase';
import SalesHistory from './pages/SalesHistory';
import PurchaseHistory from "./pages/PurchaseHistory"
import AdminUsers from './pages/AdminUsers';
console.log("App Loaded");

function App() {
  return (
    <BrowserRouter>
          <ToastContainer />   
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-product"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />
        <Route
  path="/edit-product/:id"
  element={
    <ProtectedRoute>
      <EditProduct />
    </ProtectedRoute>
  }
/>
<Route
  path="/add-supplier"
  element={
    <ProtectedRoute>
      <AddSupplier />
    </ProtectedRoute>
  }
/>
<Route
  path="/add-sale"
  element={
    <ProtectedRoute>
      <AddSale />
    </ProtectedRoute>
  }
/>
<Route
  path="/add-purchase"
  element={
    <ProtectedRoute>
      <AddPurchase />
    </ProtectedRoute>
  }
/>
<Route
  path="/sales"
  element={
    <ProtectedRoute>
      <SalesHistory />
    </ProtectedRoute>
  }
/>
   <Route
        path="/purchase-history"
        element={<PurchaseHistory />}
      />
 <Route path="/admin-users" element={<AdminUsers />} />
      </Routes>
     

    </BrowserRouter>
  );
}

export default App;