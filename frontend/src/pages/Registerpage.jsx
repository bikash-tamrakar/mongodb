import { useState } from "react"

import { toast, ToastContainer } from "react-toastify"

const Registerpage=()=>{
   
const [form, setForm]=useState({
    name:"",
    email:"",
    password:"",

})

const datasend=async()=>{


try{
 const res=await fetch("http://localhost:9000/auth/register",{

  method:"POST",
   headers:{"Content-Type":"application/json"},
                 body:JSON.stringify(form)
                


 })
 const result= await res.json()
 console.log(result)
 if(!result.success){
     throw new Error(result.message)
 }
  
    toast.success(result.message)
        setForm(
            {
               name: "",
        password: "",
        email: "",  
            }
        )

        }






catch(err){
 toast.error(err.message)
   
}


}


    return(
        <>
  <ToastContainer position="top-right" autoclose={2000} />

 <div className="container col-md-4 mt-5">
                <div className="card shadow-lg p-4">
                    <h3 className="text-center mb-3">Register</h3>

                    <input type="text" value={form.name}  className="form-control mb-2 " placeholder="Enter your name" onChange={(e) => setForm({ ...form, name: e.target.value }) }/>

                   <input type="email" value={form.email} className="form-control mb-2" placeholder="Enter your email" onChange={(e)=>setForm({...form,email:e.target.value})}/>


                    <input type="password" value={form.password} className="form-control mb-2" placeholder="Enter your password" onChange={(e)=>setForm({...form,password:e.target.value})}/>


                     <button className="btn btn-success" onClick={datasend}>Register</button>
                </div>
            </div>
       </>
    )
}

export default Registerpage


