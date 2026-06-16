
import {useRef,useState,useEffect} from 'react'

function UseRef(){

    const nameRef = useRef();
    const emailRef = useRef();
    const [formValue, setFormValue] = useState({
        name: "",
        email: ""
    });

    // To check whether the component is re-rendering or not we use useEffect hook
    useEffect(()=>{
        console.log("UseEffect always called after render and commit from UseRef ");
        console.log("Form Value: ", formValue);
    })

    console.log("UseRef component is re-rendering");
    // It should only be called when the useState hook is called and the component is re-rendered.
    //  But it is not called when the useRef hook is called because it does not cause a re-render.
    const handleSubmit = () => {
        setFormValue({
            name: nameRef.current.value,
            email: emailRef.current.value
        })
    }

    return (<>
        <input type="text" ref={nameRef} placeholder='Name' />
        <input type="email" ref={emailRef} placeholder='Email' />
        <button onClick={handleSubmit}>Submit</button>
        <p>Name: {formValue.name}</p>
        <p>Email: {formValue.email}</p>
        
    </>)

}

export default UseRef;