import { Link } from "react-router-dom";
import "./Login.css";


function Login() {
  return (
    <section className="login">
      <h2>Login</h2>

      <form className="login-form">
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <Link to="/">
        <button type="submit">Login</button>
        </Link>
      </form>
    </section>
  );
}

export default Login;
