import Input from "./main";
import { useState } from "react";
function App() {
 const [ count,setCount]= useState("")
 const handleChange = (event)=>{
 setCount(event.target.value)
}

  return (
    <div >
      <div>
        <p>City</p>
      </div>
      <h1>Input BOX</h1>
      <Input count={count} handleChange={handleChange} />
    </div>
  );
}

export default App;
