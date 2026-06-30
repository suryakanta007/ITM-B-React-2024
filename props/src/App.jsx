
import './App.css'
import Contanct from './components/Contanct'
import Home from './components/Home'
import { useState } from 'react'

function App() {
 
  const fn = ()=>{
    console.log("I am a function from App.");
    
  }

  

 
  let [count,setCount] = useState(5)
 
  

  return <div>
    {/* <h1>Props</h1>
    <Home name="Surya"/>
    <Contanct fn={fn} /> */}

    <h1>UseState Hook</h1>
    <h2>Count value : {count}</h2>
    <button onClick={(e)=>{
       
    }}>Click me</button>

  </div>
}

export default App
