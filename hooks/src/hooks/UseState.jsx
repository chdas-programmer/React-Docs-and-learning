
import { useEffect, useState } from 'react';

function UseState(){
    const [value, setValue] = useState(0);
   
    useEffect(()=>{
        console.log("UseEffect always called after render and commit from UseState component");
    },[])
    console.log(value);

    return (<>
        <p>{value}</p>
        <button onClick={() => setValue(value + 1)}>Increment</button>
    </>)
}

export default UseState;   