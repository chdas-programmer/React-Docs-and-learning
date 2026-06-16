import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UseState from './hooks/UseState.jsx'
import UseRef from './hooks/UseRef.jsx'
import UseEffect from './hooks/UseEffect.jsx'
import UseMemo from './hooks/UseMemo.jsx'
import UseCallback from './hooks/UseCallback.jsx'
import UseReducer from './hooks/UseReducer.jsx'
import CountContext from './hooks/createContext.js'
import initialState from './hooks/UseReducer.jsx'


function App() {
  return (
    <>
    <CountContext.Provider value={initialState.count}>
      <h1>React Hooks</h1>
      <h3>useState hook</h3>
      <UseState />
      <br/>
      <br/>
      <h3>useRef hook</h3>
      <UseRef />
      <br/>
      <br/>
      <h3>useEffect hook</h3>
      <UseEffect />
      <br/>
      <br/>
      <h3>useMemo hook</h3>
      <UseMemo/>
      <br/>
      <br/>
      <h3>useCallback hook</h3>
      <UseCallback/>
      <br/>
      <br/>
      <h3>useReducer hook</h3>
      <UseReducer/>
      <br/>
      <br/>
      <h3>useContext hook</h3>
      <UseContext/>
      </CountContext.Provider>
    </>
  )
  
}


export default App;


