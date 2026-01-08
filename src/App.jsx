
import React,{useState, useStatet} from 'react'

const App=()=>{

  const[a,setA]=useState(0);

  function IncreaseA(){
    setA(a+1);
  }

  function DecreaseA(){
    setA(a-1);
  }

  function JumpBy5(){
    setA(a+5);
  }


  return(
    <div>
      <h1> Value of A is: {a}</h1>
      <button onClick={IncreaseA}> Increase A </button>
      <button onClick={DecreaseA}> Decrease A </button>
      <button onClick={JumpBy5}> Jump By 5 </button>
    </div>
  )
}
export default App