import { useEffect, useState } from "react"
import { Link } from "react-router-dom"


const Navbarcomponent=({setToken})=>{
    const token=localStorage.getItem("token")
    console.log(token)


const handlelogout=()=>{
localStorage.removeItem("token")
setToken(false)
}
   
    return (
        <>
        <div className="navbar navbar-lg navbar-dark bg-dark">
<div className="container">
<Link className="navbar-brand" to="/">home page</Link>

   {
  !token && 
<>

<Link className="btn btn-outline-light me-2" to="/login">login</Link>
<Link className="btn btn-success" to="/register">Register</Link>
</>

   }



{
    token  &&
    <>
    <Link className="btn btn-outline-danger me-2" onClick={handlelogout} >logout</Link>
    <Link className="btn btn-primary me-2" to="/dashboard" >dashboard</Link>
    
</>
}
</div>


        </div>
        </>
    )
}
export default Navbarcomponent