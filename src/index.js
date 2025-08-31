import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AdminPanel from "./AdminPanel";
import SignupForm from "./SignupForm";
import DestinationMaster from "./DestinationMaster";
import DestinationDetails from "./DestinationDetails";
import MyBooking from "./MyBookings";
import SignupNoLogin from "./SignupNoLogin";
import About from "./about";
import Contact from "./contact";
import Journey from "./Journey";
import Home from "./Home";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/register" element={<Register />} /> */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/AdminPanel" element={<AdminPanel />} />
        <Route path="/SignupForm" element={<SignupForm />} />
        <Route path="/DestinationMaster" element={<DestinationMaster />} />
        <Route path="/destination-details" element={<DestinationDetails />} />
        <Route path="/MyBooking" element={<MyBooking />} />
        <Route path="/SignupNoLogin" element={<SignupNoLogin />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Journey" element={<Journey />} />
        <Route path="/Home" element={<Home />} />
      </Routes>
    </Router>
  </>
);
