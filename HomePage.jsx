import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Home/Navbar";
import Footer from "./Home/Footer";
const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Navbar />
      <h1>Welcome to Cloud Storage Service.</h1>
      <p>
        Store, manage, and share your images effortlessly in one place. Our
        cloud storage platform makes it easy to upload your favourite images,
        add captions, and access your posts anytime. Enjoy a simple,
        user-friendly experience designed to keep your content organized,
        accessible, and secure. Whether you're storing memories or sharing
        moments, everything you need is just a click away.
      </p>
      <Footer />
    </div>
  );
};

export default HomePage;
