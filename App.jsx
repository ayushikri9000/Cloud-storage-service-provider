import React from 'react'
import {BrowserRouter , Routes , Route} from 'react-router-dom'
import {Link}from 'react-router-dom'
import CreatePost from "./pages/createPost"
import HomePage from './pages/HomePage'
import GetPost from './pages/GetPost'
const App = () => {
  return (
   <>
     <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/get-posts" element={<GetPost />} />
        </Routes>
     </BrowserRouter>
   </>
  )
}

export default App
