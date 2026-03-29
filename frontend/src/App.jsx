import { BrowserRouter, Route, Routes } from "react-router"
import Loginpage from "./pages/Loginpage"
import Navbarcomponent from "./component/Navbarcomponent"
import Homepage from "./pages/Homepage"
import { useState } from "react"
import Registerpage from "./pages/registerpage"
import Dashboardpage from "./pages/Dashboardpage"
import Createnewpostpage from "./pages/Createnewpostpage"
import Editpage from "./pages/Editpage"

const App=()=>{

   const [token,setToken]=useState(
    !!localStorage.getItem("token"))
  return(

    <>
    
<BrowserRouter>
  <Navbarcomponent token={token} setToken={setToken}/>

  <Routes>
 <Route path="/" element={<Homepage/>}/>
     <Route path="/login" element={<Loginpage setToken={setToken}/>}/>
<Route path="/register" element={<Registerpage/>}/>
<Route path="/dashboard" element={<Dashboardpage/>}/>
<Route path="/dashboard/create" element={<Createnewpostpage/>}/>

<Route path="/dashboard/edit/:id" element={<Editpage/>}/>
  </Routes>



</BrowserRouter>
    
    </>
  )
}

export default App