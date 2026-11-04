import styles from './App.module.css';

import { BrowserRouter, Routes, Route, Link } from "react-router";

import FirebaseExample from './components/FirebaseExample';

import Store from './components/Store';

function App() {
  return (
    <>
     <BrowserRouter>
      <nav>
        <Link to="/">Store</Link> |{" "}
      </nav>

      <Routes>
        <Route path="/" element={<Store />} />
      </Routes>
     </BrowserRouter>
    </>
  );
}

export default App;
