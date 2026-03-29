const router=require("express").Router()
const {create}=require("../controller/testcontroller")

router.post("/create",create)


module.exports=router