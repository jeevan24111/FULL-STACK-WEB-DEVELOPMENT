import React from "react";
import ReactDOM  from "react-dom/client";
import Counting from "./counting";
import { Provider } from "react-redux";
import stores from "./STORE";

function App(){
    <Provider store={stores}>
        <Counting/>
    </Provider>
    
}



ReactDOM.createRoot(document.getElementById('root')).render(<App/>);