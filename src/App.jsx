//input
//function
//export

import react from "react";
import Card from "./components/Card";
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from "./components/Home"; 
import About from "./components/About";
import Product from "./components/Product";
import State from "./components/State";
import Form from "./components/Form";
export default function App(){
//javascript
  return(
//design html like code
<>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/sham"element={<About/>} />
  <Route path="/ap"element={<Product/>}/>
  <Route path="/state" element={<State/>}/>
  <Route path="/form" element={<Form/>}/>
</Routes>
</BrowserRouter>
</>
)
}

