import { useEffect, useState } from "react";
import { FaArrowLeft, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Admin.css";
function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] =
    useState(true);

  const navigate = useNavigate();

  // SAFE USER DATA
  const userData =
    localStorage.getItem("user");

  console.log(userData);

  const loggedInUser =
    userData &&
      userData !== "undefined"
      ? JSON.parse(userData)
      : null;

  console.log(
    "LOGGED IN USER:",
    loggedInUser
  );

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/admin/users"
      );

      console.log(res.data);

      setUsers(
        res.data.data || res.data
      );
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // CHANGE ROLE
  const handleRoleChange = async (
    userId,
    newRole
  ) => {
    try {
      await api.put(
        `/admin/user/${userId}/role`,
        {
          role: newRole,
        }
      );

      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE USER
  const handleDelete = async (
    userId
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this user?"
      );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `/admin/user/${userId}`
      );

      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="users-page">

      {/* TOP */}
      <div className="users-top">

        <div className="users-heading-box">

          <button
            className="back-btn"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            <FaArrowLeft />
          </button>

          <h2 className="users-title">
            👥 User Management
          </h2>

        </div>
      </div>

      {/* TABLE */}
      <div className="users-table-wrapper">

        <table className="users-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Change Role</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                  }}
                >
                  Loading...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                  }}
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => {

                // CURRENT USER
                const isCurrentUser =
                  loggedInUser?._id ===
                  user._id;

                // ADMIN USER
                const isAdmin =
                  user.role === "admin";

                return (
                  <tr key={user._id}>

                    {/* NAME */}
                    <td>
                      {user.name}
                    </td>

                    {/* EMAIL */}
                    <td>
                      {user.email}
                    </td>

                    {/* ROLE */}
                    <td>
                      <span
                        className={`role-badge ${user.role}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* CHANGE ROLE */}
                    {/* CHANGE ROLE */}
                    <td>

                      <select
                        value={user.role}
                        className="role-select"
                        disabled={
                          isCurrentUser ||
                          isAdmin
                        }
                        onChange={(e) =>
                          handleRoleChange(
                            user._id,
                            e.target.value
                          )
                        }
                      >
                        {/* ADMIN OPTION REMOVED */}

                        <option value="staff">
                          Staff
                        </option>

                        <option value="manager">
                          Manager
                        </option>

                      </select>

                    </td>

                    {/* DELETE */}
                    <td>

                      <button
                        className="delete-btn"
                        disabled={
                          isCurrentUser
                        }
                        onClick={() =>
                          handleDelete(
                            user._id
                          )
                        }
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>
                );
              })
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsers;