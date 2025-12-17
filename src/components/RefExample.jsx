import React, { useRef } from 'react'

function RefExample() {

 const inputBox= useRef();
 const box=useRef();
 const box1=useRef()


 const fn=()=>{
    console.log(inputBox.current.value)
 }

 const changeColor=()=>{
    box.current.style.color='red';
 }

 const makeCircle=()=>{
  box1.current.style.borderRadius="50%";
 }

  return (
    <div>

        <input type="text" ref={inputBox}/>   
        <button className='btn btn-primary' onClick={()=>fn()}>Click</button>

        <hr />

        <div ref={box}>
            <h1>Heading</h1>
            <p>Lorem ipsum dolor sit amet.</p>
        </div>

        <button className='btn btn-success' onClick={()=>changeColor()}> 
            Change color</button>

        <hr />

        <div className='box1' ref={box1} onClick={()=>makeCircle()}>

        </div>

    </div>
  )
}

export default RefExample