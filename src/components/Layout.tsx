import NavBar from "./NavBar";
import { Outlet } from "react-router";
import styles from "./Layout.module.css" 

export default function Layout() {

    return (
        <>
            <NavBar/>
            
            <main>
                <Outlet/>
            </main>
         </>
    );
}