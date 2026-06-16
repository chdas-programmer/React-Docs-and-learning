import React, { useState, useCallback } from 'react';
import Child from './UseCallbackChild.jsx';

function UseCallback() {
  const [counter, setCounter] = useState(0);
  const [input, setInput] = useState("");

  // Memorizing the callback function using useCallback
  const updateCounterFromChild = useCallback(() => {
    setCounter(Prevcounter=>Prevcounter + 1);
  }, []); // Only recreates if dependencies change (empty here to preserve the reference)

  

  return (
    <div>
      <h1>Hello from Parent: {counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>+1</button>
      
      <br /><br />
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Type here..."
      />
      <Child 
        counter={counter} 
        updateCounter={updateCounterFromChild} 
      />
    </div>
  );
}

export default UseCallback;