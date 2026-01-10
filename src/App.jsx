
import React,{useState} from 'react' ;

const App=()=>{
  const[num,setNum]=useState(5);

  const buttonClicked=()=>{
    setNum(prev=>(prev+1));
    setNum(prev=>(prev+1));
    setNum(prev=>(prev+1));
  }

  return(
    <div>
      <h1>number is {num}</h1>
      <button onClick={buttonClicked}> ClickMe</button>
    </div>
  )
}

export default App;