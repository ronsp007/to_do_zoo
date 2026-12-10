import { BrowserRouter, Route, Routes } from 'react-router'; // Om man importar från react-router, kör npm install react-router i terminal

import BackgroundMusic from './components/BackgroundMusic';
import Home from './components/Home';
import Infobox from './components/Infobox';
import Layout from './components/Layout';
import StartPage from './components/Login';
import { PlayerProvider } from './components/PlayerProvider.tsx';
import Settings from './components/Settings.tsx';
import { AuthProvider } from './components/signup/AuthProvider.tsx';
import Login from './components/signup/AuthSignInPassword.tsx';
import Register from './components/signup/AuthSignUpPassword.tsx';
import Store from './components/Store';
import Timer from './components/Timer';
import Todolist from './components/Todolist';

function App() {
  return (
    <AuthProvider>
      <PlayerProvider>
        <MainApp />
      </PlayerProvider>
    </AuthProvider>
  );
}

function MainApp() {
  //const { player} = usePlayer();

  //const {currency, setCurrency} = useCurrency();

  //console.log("Loading:", loading);
  //console.log("Player: ", player);

  return (
    <BrowserRouter>
      <BackgroundMusic />
      <Infobox />
      <Routes>
        <Route path="/to_do_zoo/" element={<StartPage />} />
        <Route path="/to_do_zoo/login" element={<Login />} />
        <Route path="/to_do_zoo/register" element={<Register />} />

        <Route element={<Layout />}>
          <Route path="/to_do_zoo/home" element={<Home />} />
          <Route path="/to_do_zoo/store" element={<Store />} />
          <Route path="/to_do_zoo/todo" element={<Todolist />} />
          <Route path="/to_do_zoo/timer" element={<Timer />} />
          <Route path="/to_do_zoo/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
