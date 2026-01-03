import axios from "axios";
import React, { useEffect, useState } from "react";

const Users = () => {
  const [users, setUser] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, []);
  //   console.log(users);

  const filteredUser = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (alert) {
      setUser(users.filter((user) => user.id !== id));
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl mb-4 font-semibold">User List</h1>
      <input
        type="text"
        name=""
        id=""
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 px-4 py-2 border rounded w-full md:w-1/2"
      />

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-red-100">
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Email</th>
            <th className="border px-2 py-1">Phone</th>
            <th className="border px-2 py-1">Company</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUser.map((user) => (
            <tr key={user.id}>
              <td className="border px-2 py-1">{user.name}</td>
              <td className="border px-2 py-1">{user.email}</td>
              <td className="border px-2 py-1">{user.phone}</td>
              <td className="border px-2 py-1">{user.company.name}</td>
              <td className="border px-2 py-1">
                <button>Edit</button>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
