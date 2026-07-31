import { useEffect, useState } from "react";
import { getUserList } from "../api";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUserList().then((res) => setUsers(res.data.data.users));
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>User Management</h1>
        <p>Manage all users from this page</p>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Verified</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={
                        user.role === "admin" ? "badge admin" : "badge user"
                      }
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>{user.isVerified ? "Yes" : "No"}</td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No Users Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="footer">Showing {users.length} users</div>
      </div>
    </div>
  );
};

export default Users;
