const mongoose=require("mongoose")
const PostSchema=new mongoose.Schema({
    img:{
        type:String,

    },
    des:{
        type:String,
        required:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:false,
    }
})

module.exports=mongoose.model("post",PostSchema)
