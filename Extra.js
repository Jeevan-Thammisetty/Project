import {Link} from "react-router-dom"
import "./Extra.css";

function Extra() {
  return (
    <>
      <div className="extra-info">
        <h1>Welcome to MySite</h1>

        <p className="description">
          This is a simple React project built to learn routing and components.
        </p>

        <div className="features">
          <h3>What you can find here</h3>
          <ul>
            <li>✔ Home page navigation</li>
            <li>✔ About information</li>
            <li>✔ Contact details</li>
            <li>✔ Login & Signin pages</li>
          </ul>
        </div>

        <button className="get-started">Get Started</button>
      </div>
    </>
  );
}

export default Extra;
