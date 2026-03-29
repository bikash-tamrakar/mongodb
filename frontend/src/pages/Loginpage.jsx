import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { loginsuccess } from "../store/authslice";

const Loginpage=({setToken})=>{
     const navigate=useNavigate();
const dispatch=useDispatch()

     const [form,setForm]=useState({
    email:"",
    password:"",

})

// if(localStorage.getItem("token")){
//     return <Navigate to="/"/>
// }

const login=async()=>{

     try{
const res=await fetch("http://localhost:9000/auth/login",
    {
        method:"POST",
        headers:{"Content-Type":"application/json"},
          body:JSON.stringify(form)
    }
)
const data=await res.json()

console.log(data)
if(!data.success){
    throw new Error(data.message)

}

dispatch(loginsuccess(data.token))
// localStorage.setItem("token",data.token)
// localStorage.setItem("user", JSON.stringify(data.user));
setToken("")
setForm("")
toast.success(data.message)
setTimeout(() => {
  navigate("/dashboard");
}, 900);
// navigate("/dashboard")

 }
 catch(err){
    toast.error(err.message)
    
 }
}
    




    return(

        <>
        
        <ToastContainer position="top-right" autoClose={2000}/>
       <div className="container col-md-4 mt-5">
        <div className="card p-4 shadow ">
            <h3 className="text-center mb-3"> login </h3>
            <input type="email" className="form-control mb-2 " placeholder="email"  value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
             <input type="password" className="form-control mb-2" placeholder="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>

            <button className="btn btn-primary w-100" onClick={login}>login</button>
        </div>
      </div>
        </>
    )
}

export default Loginpage





