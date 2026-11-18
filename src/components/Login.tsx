

import { Link } from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal




export default function StartPage(){


    return(
      <>
        <div>
          <h1>Welcome!</h1>

          <Link to="/login">
            <button >Register</button>
          </Link>
          
          <Link to="/register">
            <button >Log in</button>
          </Link>

        </div>
       

      </>

    );

}