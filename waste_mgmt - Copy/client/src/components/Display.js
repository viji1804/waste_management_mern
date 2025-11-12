import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Display() {
  const [wastes, setWastes] = useState([]);
  const [search, setSearch] = useState("");
  const fetchWaste = async () => {
    try {
      const data = await axios.get("http://localhost:5000/api/waste");
      setWastes(data.data);
    } catch (err) {
      console.log(err, "error fetching data");
      alert("error fetching data");
    }
  };
  useEffect(() => {
    fetchWaste();
  }, []);
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/waste/${id}`);
      alert("deleted");
      setWastes(wastes.filter((w) => w._id !== id));
    } catch (err) {
      console.log(err);
    }
  };
  const filtered = wastes.filter((w) => w.name.toLowerCase().includes(search.toLowerCase()));
  return (
      <div className="container">
      <input
        placeholder="search by zone name"
        className="form-control mb-3 mt-4"
        value={search} onChange={(e)=>setSearch(e.target.value)}
      />
      <h2 className="text-center text-primary mb-4">All Products</h2>
      <table className="table table-bordered table-striped">
        <thead className="table-primary text-center">
          <th>Zone Name</th>
          <th>Collection Date</th>
          <th>Vehicle ID</th>
          <th>Quantity</th>
          <th>Actions</th>
        </thead>
        <tbody className="text-center">
          {filtered.length === 0 && <p>No products found.</p>}
          {filtered.map((w) => (
            <tr key={w._id}>
              <td>{w.name}</td>
              <td>{w.collectionDate.split("T")[0]}</td>
              <td>{w.vehicleID}</td>
              <td>{w.quantity}</td>
              <td>
                <Link to={`/edit/${w._id}`} className="btn btn-danger small">
                  Edit
                </Link>
                <Link
                  onClick={() => handleDelete(w._id)}
                  className="btn btn-warning small"
                >
                  Delete
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
