import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./assets/pages/Home"
import Login from "./assets/pages/Login/Login.jsx";
import Cadastro from "./assets/pages/Cadastro/Cadastro.jsx";

function App({ API }) {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/Home" element={<Home/>} />
                <Route path="/Login" element={<Login/>} />
                <Route path="/Cadastro" element={<Cadastro/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;