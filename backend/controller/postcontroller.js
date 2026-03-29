const postmodel=require("../models/postmodel")
const fs = require("fs");
const path = require("path");


exports.createpost=async(req,res)=>{
//    console.log(req.body)
    try{
 const {des}=req.body
 const image=req.file ? req.file.filename : null
 if(!des){
    return res.status(400).json({
        success:false,
        message:"des is required"
    })
 }

const post=await postmodel.create({
   
    user:req.user.id,
     des,
     img:image
})
return res.status(201).json({
    success:true,
    message:"post created successfully"
    
})


 }

    
    catch(err){
return res.status(500).json({
    success:false,
    message:"somthing went wrong"
})
    }
}


exports.getallpost=async(req,res)=>{



    try{

        const allpost=await postmodel
.find()
.populate("user","name email")
.sort({createdAt:-1})



return res.status(200).json({
    success:true,
    data:allpost
})

    }




    catch(err){
        return res.status(500).json({
            success:false,
            message:"something went wrong"
        })
    }
}



exports.updatepost=async(req,res)=>{


    try{
const post=await postmodel.findById(req.params.id)


if(!post){
    return res.status(404).json({
        success:false,
        message:"post not found"
    })
}


if(post.user !=req.user.id){
    return res.status(403).json({
        success:false,
        message:"not authorized"
    })
}


if(req.file){
    if(post.img){
        const oldimgpath=path.join(__dirname,"../images",post.img);

        if(fs.existsSync(oldimgpath)){
            fs.unlinkSync(oldimgpath);
        }

    }
    post.img=req.file.filename
}



post.des=req.body.des || post.des

if(req.file){
    post.img=req.file.filename
}
await post.save()


return res.status(200).json({
    success:true,
    message:"post updated"
})


    }



    catch(err){
        return res.status(500).json({
        success:false,
        message:"something wrong"
        })
    }
}





exports.deletepost=async(req,res)=>{


    try{
const post=await postmodel.findById(req.params.id)



if(!post){
    return res.status(400).json({
        success:false,
message:"not found"
    })
}


if(post.user !=req.user.id){
    return res.status(403).json({
        success:false,
        message:"not authorize user"
    })
}




if (post.img) {
      const imagePath = path.join(__dirname, "../images", post.img);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }



await post.deleteOne()

return res.status(200).json({
    success:true,
    message:"post deleted successfully"
})
}





    

    catch(err){
        return res.status(400).json({
            success:false,
            message:"can not delete post"
        })
    }
}



exports.getmypost=async(req,res)=>{


try{
 const posts = await postmodel
.find({user:req.user.id})
.populate("user", "name email")
.sort({ createdAt: -1 });

return res.status(200).json({
    success:true,
    data:posts
})



    
}



catch(err){
  console.log("hello",err);
    return res.status(500).json({
        success:false,
        message:"somthing is wrong"
    })
}

}





