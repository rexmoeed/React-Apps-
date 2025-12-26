import React from "react";
import Welcome from "./components/Welcome";
import Counter from "./components/Counter";

export default function App(){
  return(
      <div style={{padding: 20}}>
        <Welcome name="Ahsan" />
        <Counter />

      </div>
  );
}
