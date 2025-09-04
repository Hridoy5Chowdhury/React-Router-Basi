import React, { useContext, useState } from 'react';
import { GlobalContext2 } from './Global';

function IncrementChild({count, setCount}) {

    const data = useContext(GlobalContext2)
 
    return (
      <>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <div>{data}</div>
      </>
    );
}

export default IncrementChild;
