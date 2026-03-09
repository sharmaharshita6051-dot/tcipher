import{useState} from "react";
import Navbar from "./components/Navbar";
import Second from "./components/Second";
function App() {
  const [screen]=useState("Second")
  return (
    <div>
     {screen==="Navbar"&& <Navbar/>}
     {screen==="Second"&& <Second/>}
    </div>
  );
}

export default App;