import { useState } from "react";
import "./App.css";

function App() {
  let [counter, setCounter] = useState(5);

  // let counter = 5;

  const addValue = () => {
    if (counter + 1 <= 20) setCounter(counter + 1);
    else setCounter(0);
  };

  const removeVlaue = () => {
    if (counter - 1 >= 0) setCounter(counter - 1);
    else setCounter(0);
  };

  return (
    <>
      <h1>React Counter</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={addValue}>Add value</button>
      <br />
      <button onClick={removeVlaue}>Remove value</button>
    </>
  );
}

export default App;
