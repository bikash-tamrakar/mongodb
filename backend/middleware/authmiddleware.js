
const jwt=require("jsonwebtoken")

exports.authmiddleware=(req,res,next)=>{
    // console.log(req.headers)
    try{
        
        const token=req.headers.authorization
        if(!token){
            return res.status(401).json({
                success:false,
                message:"token is not found"
            })
        }

        const decoded=jwt.verify(token,process.env.JWTSECRET)
req.user=decoded
next()
    }

    catch(err){
        return res.status(401).json({
            success:false,
            message:"invalid token"
        })
    }
}