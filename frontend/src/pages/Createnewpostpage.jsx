
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router"
import { createpost } from "../store/Postslice";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const Createnewpostpage=()=>{
const token=localStorage.getItem("token")
const navigate=useNavigate();
const dispatch=useDispatch();
    const [des,setDes]=useState("")
    const [img,setImg]=useState(null)





    const handlesubmit=async(e)=>{
e.preventDefault()


const formdata=new FormData()

formdata.append("des",des)
formdata.append("img",img)

//  const res = await fetch("http://localhost:9000/post/createpost", {
//           method: "POST",
//           headers:{
//              "Authorization": token 
//           },
//           body: formdata

//         }
//         )

dispatch(createpost(formdata))

// navigate("/dashboard")
 toast.success("successfully create post")




setTimeout(() => {
  navigate("/dashboard");
}, 1500);
    }


return(

    <>
<ToastContainer position="top-right" autoClose={2000} />
<div className="container mt-4">

    <div className="card shadow p-4">
        <h4>
            Creat post
        </h4>
         <form onSubmit={handlesubmit}>
<input type="text" className="form-control mb-2" value={des} onChange={(e)=>setDes(e.target.value)} placeholder="Enter description"/>
<input type="file" className="form-control mb-2" onChange={(e)=>setImg(e.target.files[0])}/>

<button className="btn btn-primary">create post</button>
        </form>
    </div>
</div>




   
    </>
)
}

export default Createnewpostpage