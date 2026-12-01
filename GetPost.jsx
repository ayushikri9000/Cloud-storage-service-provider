import React from 'react'
import axios from 'axios'
import Navbar from "./Home/Navbar"
import {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
const GetPost = () => {
   const [posts,setPosts] =useState([])

   useEffect(()=>{
    const fetchData= async ()=>{
        const res= await axios.get("http://localhost:3000/get-posts")
        setPosts(res.data.post)
        console.log(res.data)
    }
    fetchData()
   },[])

   const navigate=useNavigate()
  return (
    <>
    <Navbar />
    <section className="feed-section">
        {
            posts.length>0?(
                posts.map((post)=>(
                    <div className="get-post"  key={post._id} >  {/*coming from backend*/}
                     {/* written inside the element map is returning for identification of each element */}
                        <img src={post.image} alt="image" />
                        <p>{post.caption}</p>
                    </div>
                ))
            ):(
                    <h1>No posts available</h1>
                )
        }
    </section>
    </>

  )
}

export default GetPost
