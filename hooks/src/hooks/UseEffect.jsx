
import {useEffect} from 'react';

function UseEffect(){

    useEffect(()=>{
        console.log("UseEffect always called after render and commit from UseEffect component");
    })  

    return (
        <>
            <h1>UseEffect Hook</h1>
        </>
    )

    
    
}

export default UseEffect;

