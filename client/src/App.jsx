import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import SignUp from "./signup";
import Login from "./login";
import Home from "./home";
import {BrowserRouter,Routes,Route} from "react-router-dom";

function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            <Route path="/register" element={<SignUp />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/home" element={<Home />}></Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App;