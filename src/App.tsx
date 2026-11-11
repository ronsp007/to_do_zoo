import styles from './App.module.css';

import { BrowserRouter, Routes, Route, Link } from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal

import FirebaseExample from './components/FirebaseExample';

import Store from './components/Store';
import Todolist from './components/Todolist';
import Layout from './components/Layout';
import Home from './components/Home';
import Login from './components/Login';


function App() {
  return (
    <>
     <BrowserRouter>

      <Routes>
        <Route path="/" element ={<Login/>} />
        <Route element={<Layout/>}>
          <Route path="/home" element={<Home/>} />"
          <Route path="/store" element={<Store />} />
          <Route path="/todo" element={<Todolist />} />
        </Route>
      </Routes>

     </BrowserRouter>


    </>
  );
}

export default App;
