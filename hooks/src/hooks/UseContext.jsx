import {useContext} from 'react'
import UserContext from './createContext.js'
import {UseReducer,initialState} from './UseReducer.jsx'
import dispatch from './UseReducer.jsx'





function UseContext() {
    const count = useContext(CountContext);
    
    return (
        <>
        <h1>{count}</h1>
        <button
            onClick={() =>
            dispatch({ type: "increment" })
            }
        >
            +
        </button>

        <button
            onClick={() =>
            dispatch({ type: "decrement" })
            }
        >
            -
        </button>

        <button
            onClick={() =>
            dispatch({ type: "reset" })
            }
        >
            Reset
        </button>
        </>
    )
}