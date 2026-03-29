const mongoose=require("mongoose")
const  connectdb=async()=>{
    await mongoose.connect(process.env.MONGODBURL)
    console.log("mongo db connected")
}


module.exports=connectdb