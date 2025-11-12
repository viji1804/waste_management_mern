import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UpdateForm() {
  const [search, setSearch] = useState("");
  const [waste, setWaste] = useState([]);
  const navigate = useNavigate();

  const fetchWaste = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/waste");
      setWaste(res.data);
    } catch (error) {
      console.error("Error fetching waste:", error);
    }
  };

  useEffect(() => {
    fetchWaste();
  }, []);

  const handleUpdate = () => {
    const matched = waste.find(
      (w) => w.name.toLowerCase() === search.toLowerCase()
    );

    if (!matched) {
      alert("Record not found!");
      return;
    }

    navigate(`/edit/${matched._id}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-primary text-center mb-3">Update Waste Record</h2>

      <form onSubmit={handleUpdate}>
        <input
          placeholder="Enter Zone Name"
          className="form-control mb-3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-primary w-100" type="submit">
          Edit
        </button>
      </form>
    </div>
  );
}
