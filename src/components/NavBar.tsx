//import styles from './NavBar.module.css';


import {Link} from 'react-router';


export default function NavBar(){


    return(
        <nav>
            <Link to="/">Home</Link> |{""}
            <Link to="/store">Store</Link> |{" "}
            <Link to="/todo">Todolist</Link> |{" "}
            <Link to="/timer">timer</Link> |{""}
             {/*
                <Link to="/statistic">Statistic</Link> |{""}
                <Link to="/house">House</Link> |{""}
            */}
        </nav>

    );

}