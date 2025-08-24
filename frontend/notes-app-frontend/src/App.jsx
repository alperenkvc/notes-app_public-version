import React from 'react'
import Home from "./pages/Home/Home.jsx"
import Login from "./pages/Login/Login.jsx"
import SignUp from "./pages/SignUp/SignUp.jsx"
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"

const routes = (
  <Router>
    <Routes>
      <Route path='/dashboard' exact element={<Home/>}></Route>
      <Route path='/login' exact element={<Login/>}></Route>
      <Route path='/signup' exact element={<SignUp/>}></Route>
    </Routes>
  </Router>
)

const App = () => {
  return (
    <div>
      {routes}
    </div>
  )
}

export default App