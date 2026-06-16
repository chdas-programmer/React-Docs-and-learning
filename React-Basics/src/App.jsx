
import { useState,useEffect } from "react";
import UseState from "../src/hooks/UseState"

function App() {

  const [count, setCount]=useState(0)
   return (
    <>
     <UseState/>
     {console.log("App.jsx rendered")}
     <h1>{count}</h1>
     <button onClick={()=>setCount(count+1)}>From App.jsx</button>
   </>
   );

}


export default App;