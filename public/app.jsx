import React from "react"
import {Routes,Route} from "react-router-dom"
import Home from "./home.jsx"

function App(){
    return (
    <>
        <Routes>
            <Route path='/' element={<Home/>}></Route>  
        </Routes>
    </>
    )
}

export default App