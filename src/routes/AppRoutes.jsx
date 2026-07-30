import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Services from "../pages/Services";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Gallery from "../pages/Gallery"

export default function AppRoutes(){

return (
<Routes>

<Route path="/" element={<Home/>}/>

<Route 
path="/about"
element={<About/>}
/>

<Route 
path="/services"
element={<Services/>}
/>

<Route 
path="/contact"
element={<Contact/>}
/>

<Route 
path="/gallery"
element={<Gallery/>}
/>

</Routes>
)

}