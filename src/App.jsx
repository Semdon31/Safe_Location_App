
import {
    Routes,
    Route,
    BrowserRouter,

} from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About.jsx";
import Location from "./Pages/Location.jsx"
import Navbar from "./Components/Navbar.jsx";


export function App(){

    return(
        <>
            <BrowserRouter>
                <Navbar/>
                <Routes>
                    <Route path = "/" element = {<Home/>}/>
                    <Route path = "/Location" element = {<Location/>}/>
                    <Route path = "/About" element = {<About/>}/>
                </Routes>
            </BrowserRouter>
        </>
      
    )
}

export default App
