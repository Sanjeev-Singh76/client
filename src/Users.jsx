import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:8000/')
      .then((result) => setUsers(result.data)) 
      .catch((err) => console.log(err));
  }, []);

  // Delete data by id
const handleDelete = (id) => {
  axios.delete('http://localhost:8000/deleteUser/' + id)
    .then((result) => {
      console.log(result);
      window.location.reload(); 
    })
    .catch((err) => console.log(err));
};



  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-75 bg-white rounded p-3">
        <h3 className="text-center mb-3">User List</h3>
        <Link to="/create" className="btn btn-success mb-3">Add +</Link>

        <table className="table table-bordered table-striped text-center">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={index}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.age}</td>
                  <td>
                    <Link to={`/update/${user._id}`} className="btn btn-sm btn-primary me-2">Update</Link>
                    <button className="btn btn-sm btn-danger" 
                    onClick={(e)=>handleDelete(user._id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
