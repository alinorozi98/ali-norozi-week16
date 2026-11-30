import Input from "./main";
import { useState } from "react";
import { cities } from "./cities";
function App() {
 const [ count,setCount]= useState("")
 const hint = count && !cities.includes(count)
  ? cities.find((item) => item.startsWith(count))?.slice(count.length)
  : undefined
 const handleChange = (event)=>{
 setCount(event.target.value)
}

  return (
    <div >
      <div>
        <p>City</p>
      </div>
      <h1>Input BOX</h1>
      <Input count={count} handleChange={handleChange} hint={hint} />
    </div>
  );
}

export default App;
