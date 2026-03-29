import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router"
import { getmypost, updatepost } from "../store/Postslice";

const Editpage=()=>{
const {id}=useParams()
// console.log("hello",id)
const [des,setDes]=useState("");
const [img,setImg]=useState(null);
const {mypost}=useSelector(state=>state.allpost)
const dispatch=useDispatch()
const navigate=useNavigate()


 useEffect(() => {
    dispatch(getmypost());
  }, [dispatch]);



useEffect(()=>{
    const post=mypost.find(p=>p._id==id)
// console.log("id",post)
if(post){
    setDes(post.des)
}
},[id,mypost])



const handlesubmit=(e)=>{



    e.preventDefault()

if(id){
  
    const formdata=new FormData()
    

formdata.append("des",des)

if(img){
    formdata.append("img",img)
}
dispatch(updatepost({id,formdata}))

}
navigate("/dashboard")
}

    return(

        <>
        
<div className="container mt-4">
    <div className="card shadow p-4">\
        <h4>edit post</h4>

    <form onSubmit={handlesubmit}>

<input type="text" value={des} placeholder="enter description " className="form-control mb-3" onChange={(e)=>setDes(e.target.value)} />



<input type="file" className="form-control mb-3" onChange={(e)=>setImg(e.target.files[0])} />

<button className="btn btn-warning ">update</button>
    </form>
        </div>
</div>


        </>
    )
}

export default Editpage