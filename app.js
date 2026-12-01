const express = require("express")
const multer=require("multer")
const app=express()
const cors=require("cors")
const uploadFile=require("../services/storage.service")
const postModel= require("../models/post.model")

app.use(cors())
app.use(express.json())

const uploads=multer({storage:multer.memoryStorage()})


//creating api

app.post("/create-post",uploads.single("image"),async(req,res)=>{
    console.log(req.body)
    console.log(req.file)

    const result= await uploadFile(req.file.buffer) //uploading the file in imageKit
    const post = await postModel.create({
        image : result.url,
        caption:req.body.caption
    })

    res.status(201).json({
        message:"post created successfully",
        post : post
    })
})

app.get("/get-posts",async(req,res)=>{
    const post = await postModel.find()
    return res.status(200).json({
        message:"post fetched successfully",
       post :post 
    })
})
module.exports=app