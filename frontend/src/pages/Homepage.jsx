import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { getallpost } from "../store/Postslice";

const Homepage=()=>{
    const dispatch=useDispatch();
    const {posts,loading}=useSelector(state=>state.allpost);

useEffect(()=>{
    dispatch(getallpost())
},[])
console.log(posts)
    return(

        <>
   {
    loading &&
    <div className="d-flex justify-content-center align-items-center" style={{height: "100vh"}}>
  <div className="spinner-border text-primary" role="status">
    <span className="visually-hidden">Loading...</span>
  </div>
</div>
   }

   {/* {
    posts && posts.length>0 &
    posts.map((p,i)=>(
            <div key={i}>
            {p.des}
        </div>
    ))
   }      */}

        


<div className="container mt-4">
    <div className="row">
 {
            posts && posts.length>0 &&
            posts.map((p,i)=>(
<div className="col-md-4" key={i}>
                <div className="card mb-4 shadow" >
                    {
p.img && 
<img  style={{maxHeight:"200px",objectFit:"cover"}} src={`http://localhost:9000/images/${p.img}`}  alt="post image" className="card-img-top"/>

                    }

<div className="card-body">
{
    p.des &&
    <p>{p.des}</p>
}

  {
    p.user?.name &&
    <h5 className="text-primary" >{p.user?.name}</h5>
  }  
    </div>

                </div>
                  </div>
            ))
        }

    </div>
</div>
       
        </>
    )
}

export default Homepage











