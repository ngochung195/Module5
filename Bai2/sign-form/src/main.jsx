import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import bootstrapLogo from "./assets/bootstrap-logo.svg";

const signInForm = (
  <div className="container d-flex align-items-center text-center form-signin-wrapper">
    <div className="form-signin">
      <form>
        <img
          className="mb-4"
          src={bootstrapLogo}
          alt="Bootstrap Logo"
          width="72"
          height="57"
        />
        <h1 className="h3 mb-3 fw-normal">Please sign in</h1>

        <div className="form-floating">
          <input
            type="email"
            className="form-control email"
            id="floatingInput"
            placeholder="name@example.com"
          />
          <label htmlFor="floatingInput">Email address</label>
        </div>

        <div className="form-floating">
          <input
            type="password"
            className="form-control password"
            id="floatingPassword"
            placeholder="Password"
          />
          <label htmlFor="floatingPassword">Password</label>
        </div>

        <div className="checkbox mb-3">
          <label>
            <input type="checkbox" value="remember-me" /> Remember me
          </label>
        </div>

        <button className="w-100 btn btn-lg btn-primary" type="submit">
          Sign in
        </button>

        <p className="mt-5 mb-3 text-muted">&copy; 2017–2026</p>
      </form>
    </div>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(signInForm);
