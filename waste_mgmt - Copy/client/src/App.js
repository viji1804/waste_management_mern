import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import AddForm from "./components/AddForm";
import UpdateForm from "./components/UpdateForm";
import Display from "./components/Display";
import DeleteForm from "./components/DeleteForm";
import Home from "./components/Home";
export default function App() {
  return (
    <Router>
      <div className="container-fluid h-100">
        <nav className="navbar navbar-expand-lg navbar-light bg-light px-3 py-3">
          <Link to="/" className="navbar-brand fw-bold">
            Waste Management System
          </Link>
          <div className="ms-auto">
            <Link to="/add" className="btn btn-outline-primary mx-2">
              Add
            </Link>
            <Link to="/update" className="btn btn-outline-primary mx-2">
              Update
            </Link>
            <Link to="/display" className="btn btn-outline-primary mx-2">
              Display
            </Link>
            <Link to="/delete" className="btn btn-outline-primary mx-2">
              Delete
            </Link>
          </div>
        </nav>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddForm />} />
        <Route path="/edit/:id" element={<AddForm/>}/>
        <Route path="/update" element={<UpdateForm />} />
        <Route path="/display" element={<Display />} />
        <Route path="/delete" element={<DeleteForm />} />
      </Routes>
    </Router>
  );
}
