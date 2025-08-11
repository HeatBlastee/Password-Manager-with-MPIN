import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/Login"
import Register from "./components/Register"
import Dashboard from "./components/Dashboard"
import PrivateRoute from "./components/PrivateRoute"
import Mpin from "./components/Mpin"
import CreatePassword from "./components/CreatePassword"
import UpdatePassword from "./components/UpdatePasswords"


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/set-mpin" element={<PrivateRoute><Mpin /></PrivateRoute>} />
        <Route path="/create" element={<PrivateRoute><CreatePassword /></PrivateRoute>} />
        <Route path="/update/:id" element={<PrivateRoute><UpdatePassword/></PrivateRoute>}/>
      </Routes>
      </BrowserRouter>
  )
}

export default App
