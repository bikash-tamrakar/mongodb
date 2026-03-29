const router=require("express").Router()
const { createpost, getallpost, updatepost, deletepost, getmypost}=require("../controller/postcontroller")
const {authmiddleware}=require("../middleware/authmiddleware")

const multer=require("multer")

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"images/")
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname)
    }
})

const upload=multer({
    storage
})


router.get("/getallpost",getallpost)

router.post("/createpost",authmiddleware,upload.single("img"),createpost)



router.put("/editpost/:id",authmiddleware,upload.single("img"),updatepost)


router.delete("/:id",authmiddleware,deletepost)


router.get("/getmypost",authmiddleware,getmypost)








module.exports=router


