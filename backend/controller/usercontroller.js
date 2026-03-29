const usermodel=require("../models/usermodel")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")



exports.register= async(req,res)=>{

    console.log(req.body)
    try{
const {name,email,password}=req.body
const userexist=await usermodel.findOne({email})
if(userexist){
    return res.status(400).json({
success:false,
message:"email already exist"
    })
}

const hashpassword=await bcrypt.hash(password,10)
const user=await usermodel.create({
    name,
    email,
    password:hashpassword
})
return res.status(201).json({
    success:true,
    message:"user register successfully"
})
    }
    catch(err){
       return res.status(500).json({
            success:false,
            message:"server error"
        })
    }
}







exports.login=async(req,res)=>{
    try{
        const {email,password}=req.body
const user=await usermodel.findOne({email})
if(!user){
    return res.status(404).json({
        success:false,
        message:"user not found",
    })
}
const ismatch=await bcrypt.compare(password,user.password)

if(!ismatch){
    return res.status(404).json({
        success:false,
        message:"invalid email or password"
    })
}
const token=jwt.sign({
    id:user._id,
    name:user.name,
    email:user.email,

},process.env.JWTSECRET,
{expiresIn:"1d"}
)

return res.status(200).json({
    success:true,
    message:"login success",
    token:token
})


    }

    catch(err){
        return res.status(500).json({
success:false,
message:"can't login"
        })
    }
}