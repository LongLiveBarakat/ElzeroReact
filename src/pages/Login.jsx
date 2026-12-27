import { useState } from "react";
import "./login.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // saving the logged user in local storage to persist the login state across page reloads
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("loggedUSer");
    console.log(savedUser);
    console.log(JSON.parse(savedUser));
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
    setIsLoading(true);
    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed To Login");
        return res.json();
      })
      .then((data) => {
        const user = {
          id: data.id,
          firstName: data.firstName,
        };
        // save data to local storage
        localStorage.setItem("loggedUSer", JSON.stringify(user));
        setLoggedUser(user);
      })
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }

  if (loggedUser) {
    return (
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {loggedUser.firstName}</h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              autoComplete="current-password"
              placeholder="Enter Your Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Trying To Login ..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
