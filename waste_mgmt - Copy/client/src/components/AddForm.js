import { React } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useParams,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
export default function AddForm() {
    const { id } = useParams();
  const {
    register,
    formState: { errors },
    setValue,
    handleSubmit,
    reset,
    } = useForm();
    useEffect(() => {
        const fetchWaste = async () => {
            if (id) {
                const res = await axios.get(`http://localhost:5000/api/waste/${id}`)
                const data = res.data;
                setValue("name", data.name);
                setValue("collectionDate", data.collectionDate);
                setValue("vehicleID", data.vehicleID);
                setValue("quantity", data.quantity);
            }
        }; fetchWaste();
    }, [id, setValue]);
  const navigate = useNavigate();
  const [waste, setWaste] = useState([]);
  const [search, setSearch] = useState("");
    const onSubmit = async (data) => {
        if (new Date(data.collectionDate) > new Date()) {
            alert("Collection date must not be in the future");
            return;
        }
        try {
            if (id) {
                await axios.put(`http://localhost:5000/api/waste/${id}`, data);
                alert("updated successfully");
            }
            else {
                await axios.post("http://localhost:5000/api/waste", data);
                alert("added successfully")
            }
            reset();
            navigate("/");
        } catch (err) {
            console.log(err);
            alert("cant add, sorry!");
        }
    };
  return (
    <div className="container">
          <h1 className="text-primary text-center">{id ? "Update Waste Details" : "Add Waste Details"}</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Zone Name"
          className="form-control mb-3"
          {...register("name", { required: true })}
        />
        {errors.name && (
          <p className="text-danger small ">"Name is Required"</p>
        )}
        <input
          placeholder="collection date"
          className="form-control mb-3"
          type="date"
          {...register("collectionDate", { required: true })}
        />
        {errors.collectionDate && (
          <p className="text-danger small">Expiry Date is required</p>
        )}
        <input
          placeholder="vehicle ID"
          className="form-control mb-3"
          {...register("vehicleID", { required: true })}
        />
        {errors.vehicleID && (
          <p className="text-danger small">Vehicle ID is required</p>
        )}
        <input
          placeholder="quantity"
          type="number"
          className="form-control mb-3"
          {...register("quantity", { required: true, min: 1 })}
        />
        {errors.quantity && (
          <p className="text-danger small">Quantity is required and min is 1</p>
        )}
        <button className="btn btn-primary w-100">Add</button>
      </form>
    </div>
  );
}
