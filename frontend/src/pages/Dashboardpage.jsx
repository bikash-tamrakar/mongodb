import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { deletepost, getmypost } from "../store/Postslice";
import { Link } from "react-router";
import { toast, ToastContainer } from "react-toastify";


const Dashboardpage=()=>{
    const dispatch=useDispatch();
const {mypost,loading}=useSelector(state=>state.allpost)


useEffect(()=>{
  
    dispatch(getmypost())
},[])
console.log("hello",mypost)



const handledelete=async(id)=>{
    console.log(id)
    if(window.confirm("do you want to delete this post ?")){
        await dispatch(deletepost(id))
        dispatch(getmypost())
        toast.success("successfully deleted")
    }
}
















    return(

        <>
         <ToastContainer position="top-right" autoclose={2000} />
   <div className="container mt-4">
<div className="d-flex justify-content-between mb-3">

<h3>my post</h3>
<Link to="/dashboard/create" className="btn btn-primary">create new post</Link>

</div>
<div className="card shadow">
    <div className="card-body">
        <table className="table table-bordered table-hover">
            <thead className="table-dark">
                <tr>
                    <th>S.N</th>
                    <th>Image</th>
                    <th>Description</th>
                    <th>Action</th>
                </tr>
    
            </thead>
            <tbody>

{
    mypost && mypost.length==0 &&
    <tr>
        <td className="text-center">no post found</td>
    </tr>
    
}
{
    mypost && mypost.length>0 &&
    mypost.map((m,i)=>(
        <tr key={i}>
            <td>{i+1}</td>
          <td>
            {
                m.img &&
                <img src={`http://localhost:9000/images/${m.img}`}
                height="60" width="80" 
                style={{objectFit:"cover"}}/>
            }
          </td>

          <td>
            {m.des}
          </td>
          <td>
            <Link to={`/dashboard/edit/${m._id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
            <button className="btn btn-sm btn-danger" onClick={()=>handledelete(m._id)}>Delete</button>
          </td>
        </tr>
    ))
}

            </tbody>

        </table>
    </div>
</div>






   </div>

           </>
    )
}

export default Dashboardpage





