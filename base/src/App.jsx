import Input from "./main";
import { useState } from "react";
import { cities } from "./cities";
import styles from "./component/app.module.css"
import SuggestionsList from "./SuggestionsList";

function App() {
 const [ count,setCount]= useState("")
 const hint = count && !cities.includes(count)
  ? cities.find((item) => item.startsWith(count))?.slice(count.length)
  : undefined
 const handleChange = (event)=>{
 setCount(event.target.value)
}

  return (
    <div className={styles.contaner}>
      <div className={styles.poster}>
        <p>City</p>
      </div>
      <h1>Input BOX</h1>
      <Input count={count} handleChange={handleChange} hint={hint} />
      <SuggestionsList count={count}/>
    </div>
  );
}

export default App;
