import React from "react";
import {useDispatch, useSelector} from "react-redux";

const App = () => {
  const counter = useSelector((state) => state?.counter);
  console.log(counter);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>{counter}</h2>
      <button onClick={() => {dispatch({type: "inc"})}}>+</button>
      <button onClick={()=>{dispatch({type: "dec"})}}>-</button>
    </div>
  );
};

export default App;
