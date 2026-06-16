import React, { useMemo,memo } from 'react';


const UseCallbackChild = ({ counter, updateCounter }) => {
  console.log("Child is Rendering!!!");

  // Memorizing an intensive computed value using useMemo
  const childNumber = useMemo(() => {
    let output = 0;
    // Simulating a heavily computational loop
    for (let i = 0; i < 500000000; i++) {
      output++;
    }
    return output;
  }, []); // Runs only once initially unless dependency updates

  return (
    <div style={{ border: '2px solid black', padding: '20px', margin: '20px' }}>
      <h2>Child Component</h2>
      <p>Counter value from parent: {counter}</p>
      <p>Computed Value (useMemo): {childNumber}</p>
      <button onClick={updateCounter}>Update Parent Counter From Child</button>
    </div>
  );
};


export default memo(UseCallbackChild);

