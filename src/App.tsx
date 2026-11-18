import styles from './App.module.css';
import FirebaseExample from './components/FirebaseExample';


import { BrowserRouter, Routes, Route, Link } from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal
import { useState } from 'react';

import Store from './components/Store';
import Todolist from './components/Todolist';
import Layout from './components/Layout';
import Home from './components/Home';
import Login from './components/Login';
import Timer from './components/Timer';

import { MoneyBank, useCurrency } from './components/MoneyBank';
import { PlayerProvider } from './components/PlayerContext';
import { usePlayer } from './components/PlayerContext.tsx';




function App() {
  

  return (
    <>
     <MoneyBank>
        <PlayerProvider>
          <MainApp/>
        </PlayerProvider>  
     </MoneyBank>
    </>
  );
}

function MainApp() {
  const { player } = usePlayer();

  const {currency, setCurrency} = useCurrency();
  return (
     <>
        <div>
          <h2>Pengar: {player.coins}</h2>
          <p>Money: {currency}</p>
          {/*<button onClick={() => setCurrency(currency + 1)}> +1 </button> */}
        </div>
        

        <BrowserRouter>
            <Routes>
              <Route path="/" element ={<Login/>} />
              <Route element={<Layout/>}>
                <Route path="/home" element={<Home/>} />"
                <Route path="/store" element={<Store />} />
                <Route path="/todo" element={<Todolist />} />
                <Route path="/timer" element={<Timer />} />
              </Route>
            </Routes>
        </BrowserRouter>
      </>
  )
}

export default App;
