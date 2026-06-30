import { useState } from 'react'
import Card from './components/Card';


function App() {
  console.log("App render..")
  const [count,setCount] = useState(5);
  const [obj,setObj] = useState({
    name:"Surya",
    age:45,
  })

  console.log(obj)

  return (
    <div className='bg-amber-800'>
      <h1>Counter Value :{count}</h1>
      <h1>Name : {obj.name}</h1>
      <button onClick={()=>{
        setCount((prev)=>prev+1)
        
      }}>Click me</button>
      <button onClick={()=>{
        obj.name = "Moon"
        setObj({...obj})
        console.log(obj)
      }}>Change Name</button>
    <Card/>

    </div>
  )
}

export default App
