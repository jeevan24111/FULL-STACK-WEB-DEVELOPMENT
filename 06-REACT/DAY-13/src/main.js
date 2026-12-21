import React from "react";
import ReactDOM from "react-dom/client";
import {BrowserRouter, Link, Route, Routes} from 'react-router';
import Home from "./home";
import Contact from "./contact";
import About from "./about";

function App(){
    return(
        
          <BrowserRouter>
            <nav>
                <Link to="/">HOME</Link>
                <Link to="/Contact">Contact</Link>
                <Link to="/About">About</Link>  
            </nav>
          <Routes>
            <Route path="/" element={<Home></Home>} ></Route>
            <Route path="/contact" element={<Contact></Contact>}></Route>
            <Route path="/About" element={<About></About>}></Route>
          </Routes>
          </BrowserRouter>
        
    )
}

const ele=ReactDOM.createRoot(document.getElementById('root'));
ele.render(<App/>);