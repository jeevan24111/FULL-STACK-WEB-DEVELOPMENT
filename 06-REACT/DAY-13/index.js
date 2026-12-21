import React from "react";
import ReactDOM from "react-dom/client";
import {BrowserRouter, Link, Route, Routes} from 'react-router';
import Home from "./src/Home";
import Contact from "./src/Contact";
import About from "./src/About";

function App(){
    return(
        
          <BrowserRouter>
            <nav>
                <Link to="/">HOME</Link>
                <Link to="/Contact">Contact</Link>
                <Link to="/About">About</Link>  
            </nav>
          <Routes>
            <Route path="/" element={<Home/>} ></Route>
            <Route path="/Contact" element={<Contact/>}></Route>
            <Route path="/About" element={<About/>}></Route>
          </Routes>
          </BrowserRouter>
        
    )
}

const ele=ReactDOM.createRoot(document.getElementById('root'));
ele.render(<App/>);