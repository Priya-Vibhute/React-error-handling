import React, { useState } from 'react'

function A() {

  const [count,setCount]=useState(0);

  if(count==5)
  {
    throw new Error("Something went wrong")
  }
  
  return (
    <div>
        <h1 onClick={()=>setCount(count+1)}> Count is {count}</h1>
    </div>
  )
}

export default A