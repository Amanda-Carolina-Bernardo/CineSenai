import {BrowserRouter, Route, Routes} from "react-router-dom"
import { Navbar } from "./components/Navbar";
import { Rodape } from "./components/Rodape";
import { Home } from "./pages/Home";
import DetalheFilme from "./pages/DetalheFilme";
import { Login } from "./pages/Login";

function App(){
  return (
    <BrowserRouter>
    <Navbar/>

    <Routes>
        <Route path="/" element={<Home/>}/> 
        <Route path="/filmes/:id" element= {<DetalheFilme/>}/> 
        <Route path="*" element= {<Home/>}/>
        <Route path="/login" element={<Login/>} />
    </Routes>

    <Rodape/>
    </BrowserRouter>
  );

}

export default App;




