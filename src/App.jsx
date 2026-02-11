/*import { Dashboard } from './assets/Components/Dashboard.jsx'
import { Home } from './assets/Components/Home.jsx'
import { Login } from './assets/Components/Login.jsx'
import {BrowserRouter, Route, Link, Routes} from 'react-router-dom'
function App () {

  return (
    <BrowserRouter>


    

    <Routes>
        <Route path="/users/:id" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
    </Routes>
    </BrowserRouter>
  )

}

export default App
*/

/*import { useState,useEffect } from "react";
function App() {
  const[count, setCount] = useState(0);
  useEffect(() => {
    console.log("Count changed:" , count);
    document.title = 'count:${count}';
  })

  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick = {() =>setCount(count+1)}>Increment</button>
    </div>
  )
}

export default App*/

/*import { useState, useEffect } from "react";

function App() {


  //const [count, setCount] = useState(() => {
    //const savedCount = localStorage.getItem("count");
    //return savedCount ? Number(savedCount) : 0;
  //});

  const getVal = localStorage.getItem('countValue');
  const iniVal = (getVal != null)? JSON.parse(getVal) : 0;
  const [count, setCount] = useState(iniVal);

  useEffect(() => {
    console.log("count changed:", count);
    document.title = `count: ${count}`;
    localStorage.setItem("count", count);
  }, [count]);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default App */


/*
import { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  //const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetdata = async () => {
      const resp = await fetch("https://jsonplaceholder.typicode.com/photos");
      //const resp = await fetch("https://fakestoreapi.com/products");
      const data = await resp.json();
      console.log(data[0].title);
      //console.log(data);
      //setProducts(data);
      setItems(data);
    };
    fetdata();
  }, []);

  return (
    <>
      <h1>products: </h1>
      <div>
        {items.map((item) => (
          <div key={item.id}>
            <img src={item.image} alt={item.title} width="100" />
            <h1>{item.title}</h1>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

*/


import { Dashboard } from "./Components/Dashboard.jsx";
import { Home } from "./Components/Home.jsx";
import { Login } from "./Components/Login.jsx";
import { BrowserRouter, Route, Link, Routes } from "react-router-dom";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}
