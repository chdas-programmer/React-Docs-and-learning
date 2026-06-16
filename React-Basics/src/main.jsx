
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(

     <>
        <App />
        {console.log("Main.jsx rendered")}
        <br></br>
        <button onClick={()=>{console.log("Another one from main.jsx")}}>Hello</button>
     </> 
   
) 