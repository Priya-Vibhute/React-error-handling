import React, { useReducer } from "react";

function ReducerExample() {
  const initialValue = { count: 0 };
  
  const reducer = (state,action) => {
    
    switch(action.type)
    {
      case 'INC':
        return {count:state.count+1}
      case 'DEC':
        return {count:state.count-1}
      case 'RESET':
        return {count:0}
      case 'SQUARE':
        console.log(state)
        return {count:state.count*state.count}
    }

  };

  const [state, dispatch] = useReducer(reducer, initialValue);

  return (
    <div>
      <h1>Count is {state.count}</h1>
      <button
        className="btn btn-primary m-2"
        onClick={() => dispatch({ type: "INC" })}
      >
        Increment
      </button>
      <button
        className="btn btn-primary m-2"
        onClick={() => dispatch({ type: "DEC" })}
      >
        Decrement
      </button>
      <button
        className="btn btn-primary m-2"
        onClick={() => dispatch({ type: "RESET" })}
      >
        Reset
      </button>

      <button
        className="btn btn-primary m-2"
        onClick={() => dispatch({ type: "SQUARE" })}
      >
       Square
      </button>
    </div>
  );
}

export default ReducerExample;
