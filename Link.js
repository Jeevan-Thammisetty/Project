import { Routes, Route} from "react-router-dom"

import { BrowserRouter } from "react-router-dom";
import Home from "./Home"
import Navbar from "./Navbar";
import Login from "./Login";
import About from "./About";
import Contact from "./Contact";
import Signin from "./Signin";
import Extra from "./Extra";
function Link(){
    return(
        <>
       
        <BrowserRouter>
        <Routes>
            <Route path="/"element={<Navbar/>}/>
            <Route path="/Extra" element={<Extra/>}/>
            <Route path="/home" element={<Home/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/signin" element={<Signin/>}/>
        </Routes>
        </BrowserRouter>
        </>
    )
}
export default Link