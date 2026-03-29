const mongoose=require("mongoose")
const TestSchema=new mongoose.Schema({
    name:String,



    
},{timestamps:true}
)

module.exports=mongoose.model("test",TestSchema)