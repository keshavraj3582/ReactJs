
import React,{useState} from 'react'

const App=()=>{

  const[a,setA]=useState({name:"Keshav",age:24})

  const DestructingA=()=>{
    const newa={...a};
    newa.name="Raj";
    newa.age=25;
    setA(newa);
  }

  return(
    <div>
      <h1>{a.name} is {a.age} years old</h1>
      <button onClick={DestructingA}> ChangeA</button>
    </div>
  )
}

export default App