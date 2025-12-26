import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';




export default function App(){

  const[count,setCount]= useState(0);
  const name= "Students";
  return(
    <div style={{padding:20}}>
      <h1>Hello {name}! how are you!</h1>
      <p>This is my first vite-react code </p>
      <p>React renders html through JSX.</p>
      <button onClick={() => setCount(count +1)}>Clicked {count} times</button>

    </div>

  );
}
