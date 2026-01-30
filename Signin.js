import {Link} from "react-router-dom"
import "./Signin.css";

function Signin() {
  return (
    <section className="signup">
      <h2>Sign Up</h2>

      <form className="signup-form">
        <input type="text" placeholder="Username" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <Link to="/signup">
        <button type="submit">Create Account</button>
        </Link>
      </form>
    </section>
  );
}

export default Signin;
