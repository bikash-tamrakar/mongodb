

const testmodel=require("../models/testmodel")


exports.create=async(req,res)=>{
    const {name}=req.body
    if(name){
        const data=await testmodel.create({
            name,
        })
        res.json(data)
    }
   
}