
import { BrowserRouter, Routes, Route} from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal

import Store from './components/Store';
import Todolist from './components/Todolist';
import Layout from './components/Layout';
import Home from './components/Home';
import StartPage from './components/Login';
import Register from './components/Signup/Auth_signup_password.tsx';
import Login from './components/Signup/Auth_signin_password.tsx';
import Timer from './components/Timer';
import Settings from './components/Settings.tsx';
import BackgroundMusic from './components/BackgroundMusic';
import Infobox from './components/Infobox';

import { AuthProvider } from "./components/Signup/AuthContext.tsx";
import { PlayerProvider } from './components/PlayerContext';


function App() {
  
  return (
    <>
     <AuthProvider>
        <PlayerProvider>
          <MainApp/>
        </PlayerProvider>  
     </AuthProvider>
    </>
  );
}

function MainApp() {
  //const { player} = usePlayer();

  //const {currency, setCurrency} = useCurrency();

  //console.log("Loading:", loading);
  //console.log("Player: ", player); 

  return (
     <>
        <BrowserRouter>
        <BackgroundMusic />
        <Infobox />
            <Routes>
              <Route path="/to_do_zoo/" element ={<StartPage/>} />
              <Route path="/to_do_zoo/login" element={<Login/>} />
              <Route path="/to_do_zoo/register" element={<Register/>} />

              <Route element={<Layout/>}>
                <Route path="/to_do_zoo/home" element={<Home/>} />
                <Route path="/to_do_zoo/store" element={<Store />} />
                <Route path="/to_do_zoo/todo" element={<Todolist />} />
                <Route path="/to_do_zoo/timer" element={<Timer />} />
                <Route path="/to_do_zoo/settings" element={<Settings />} />
              </Route>
            </Routes>
        </BrowserRouter>
      </>
  )
}

export default App;
