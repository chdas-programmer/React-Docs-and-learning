import { use, useState } from "react";

function UseState(){
    const [memoizeState,dispatchFunction ]=useState(0);
    const [memoizeState1,dispatchFunction1]=useState(1);
    const [memoizeState3,dispatchFunction2]=useState(2);

    return (
        <>
            <h1>{memoizeState}</h1>
            
            <button onClick={()=>dispatchFunction(memoizeState+1)}>CallDispatchFunction</button>
            {console.log("UseState.jsx rendered")}
        </>
        
    );

}

export default UseState;


