import express from "express"
import dotenv from "dotenv"
dotenv.config()

const port=process.env.PORT || 9000

const app=express();

app.get("/health",(req,res)=>{
    return res.status(200).json({message : "all is good"})
})

app.get("/",(req,res)=>{
    return res.status(200).json({
        message:"hello aadarsh v2"
    })
})

app.listen(port,()=>{
    console.log(`server started ${port}`)
})