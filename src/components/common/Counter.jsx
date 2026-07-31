import { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

  const addValue = () => {
    if (counter < 20) {
      setCounter(counter + 1);
    }
  };

  const removeValue = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  return (
    <div className="card">
      <h1>Change Counter</h1>
      <p>Use useState hook for changing value on UI</p>
      <p>{counter}</p>
      <button type="button" onClick={addValue}>
        Add Value
      </button>{" "}
      <button type="button" onClick={removeValue}>
        Remove Value
      </button>
    </div>
  );
};

export default Counter;
