import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
export default function UpdateForm() {
  const [search, setSearch] = useState("");
  const [waste, setWaste] = useState([]);
  const navigate = useNavigate();
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/waste");
      setWaste(res.data);
    } catch (error) {
      console.error("Error fetching waste:", error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const handleDelete = async () => {
    const res = waste.find((w) => w.name === search);
    try {
      await axios.delete(`http://localhost:5000/api/waste/${res._id}`);
      setWaste(waste.filter((w) => w._id !== res._id));
      alert("deleted successfully");
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="container">
      <form onSubmit={handleDelete}>
        <input
          placeholder="enter zone name"
          value={search}
          className="form-control mb-4 mt-4"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="btn btn-primary w-100"
          onClick={() => handleDelete()}
        >
          Delete
        </button>
      </form>
    </div>
  );
}
