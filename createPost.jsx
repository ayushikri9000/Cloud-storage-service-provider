import React from "react";
import axios from "axios";
import Navbar from "./Home/Navbar"
import {useNavigate} from'react-router-dom'
const createPost = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit clicked"); // 1
    const formData = new FormData(e.target);
    console.log(formData.get("image"), formData.get("caption")); // 2
    const res = await axios.post("http://localhost:3000/create-post", formData);
    console.log(res);
  };

  const navigate=useNavigate()

  return (
    <>
    <Navbar />
      <section className="post-section">
        <div className="post-align">
          <h1>Create Post</h1>
          </div>
        <form className="form-data" onSubmit={handleSubmit}>
          <label htmlFor="image">Image:- </label>
          <input
            id="image"
            name="image"
            type="file"
            placeholder="choose your image"
          />
          <br />
          <label htmlFor="caption">Caption:- </label>
          <div className="caption-row">
            <input
              id="caption"
              name="caption"
              type="text"
              placeholder="enter your caption"
            />
            <button type="submit" onClick={()=>alert("image submitted")}>Submit</button>
          </div>
        </form>
      </section>
    </>
  );
};

export default createPost;
