import Extra from "./Extra";
import "./Navbar.css";
import { Link } from "react-router-dom";
function Navbar({ setPage }) {
  return (
    <>
    <nav className="navbar">
      <h2 className="logo">MySite</h2>

      <ul className="nav-links">
        <Link to="/home">
        <li><button >Home</button></li>
         </Link>
        <Link to="/about">
        <li><button >about</button></li>
         </Link>
       <Link to="/contact">
        <li><button >contact</button></li>
         </Link>
        <Link to="/login">
        <li><button >Login</button></li>
         </Link>
          <Link to="/signin">
        <li><button >Signin</button></li>
         </Link>

      </ul>
    </nav>



    <div className="extra-info">
        <h3>Welcome to MySite</h3>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3EbmfM1YRtI3Dy1tSCoeSu24Nw-Xc9O8ZVQ&s"></img>

        <p>This is a student project built using React.</p>
      </div>
      <Extra/>

    </>
  );
}

export default Navbar;
