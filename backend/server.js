const express=require("express")
const cors=require("cors")
require("dotenv").config()

const db=require("./config/db")
const testroute=require("./routes/testroute")
const userroute=require("./routes/userroute")
const postroute=require("./routes/postroute")
const app=express()
db()
app.use(cors())
app.use(express.json())
app.use("/images", express.static("images"));
app.use("/test",testroute)



app.use("/auth",userroute)
app.use("/post",postroute)





app.listen(9000,()=>{
    console.log("server is running")
})